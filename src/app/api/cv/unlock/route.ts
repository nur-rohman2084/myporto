import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  checkPinRateLimit,
  clearPinFailures,
  createCvSessionToken,
  CV_SESSION_COOKIE_NAME,
  CV_SESSION_TTL_SECONDS,
  getClientIp,
  getConfiguredServerPin,
  getPrivateContactFromEnv,
  recordPinFailure,
  verifyCvSessionToken,
  verifyPinConstantTime,
} from "@/lib/cv-auth";
import { getPortfolioData } from "@/lib/sheets";

export const dynamic = "force-dynamic";

const UnlockRequestSchema = z.object({
  pin: z.string().min(1).max(128),
});

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
};

/**
 * GET /api/cv/unlock
 * Restores an already-authenticated owner session (via signed HttpOnly cookie)
 * so refreshing `/cv-studio` within 2 hours does not force re-typing the PIN.
 */
export async function GET(request: NextRequest) {
  const serverPin = getConfiguredServerPin();
  if (!serverPin) {
    return NextResponse.json(
      {
        unlocked: false,
        pinConfigured: false,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  const sessionToken = request.cookies.get(CV_SESSION_COOKIE_NAME)?.value;
  const isValidSession = verifyCvSessionToken(sessionToken, serverPin);

  if (!isValidSession) {
    return NextResponse.json(
      {
        unlocked: false,
        pinConfigured: true,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  const bundle = await getPortfolioData();
  const privateContact = getPrivateContactFromEnv(
    bundle.profile.location_public
  );

  return NextResponse.json(
    {
      unlocked: true,
      pinConfigured: true,
      privateContact,
      bundle,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

/**
 * POST /api/cv/unlock
 * Verifies `CV_ACCESS_PIN` using `crypto.timingSafeEqual`, enforces per-IP
 * brute-force rate limiting, issues a signed `HttpOnly` session cookie, and
 * injects `PRIVATE_PHONE_NUMBER` exclusively from server environment variables.
 */
export async function POST(request: NextRequest) {
  const serverPin = getConfiguredServerPin();

  if (!serverPin) {
    return NextResponse.json(
      {
        unlocked: false,
        code: "PIN_NOT_CONFIGURED",
        messageId:
          "Variabel server CV_ACCESS_PIN belum disetel. Tambahkan CV_ACCESS_PIN (minimal 4 karakter) dan PRIVATE_PHONE_NUMBER pada Environment Variables Vercel atau .env.local.",
        messageEn:
          "Server variable CV_ACCESS_PIN is not configured yet. Add CV_ACCESS_PIN (min 4 characters) and PRIVATE_PHONE_NUMBER in Vercel Environment Variables or .env.local.",
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const clientIp = getClientIp(request);
  const rateCheck = checkPinRateLimit(clientIp);

  if (!rateCheck.allowed) {
    return NextResponse.json(
      {
        unlocked: false,
        code: "RATE_LIMITED",
        retryAfterSeconds: rateCheck.retryAfterSeconds,
        messageId: `Terlalu banyak percobaan PIN yang salah. Silakan tunggu ${Math.ceil(
          rateCheck.retryAfterSeconds / 60
        )} menit sebelum mencoba lagi.`,
        messageEn: `Too many incorrect PIN attempts. Please wait ${Math.ceil(
          rateCheck.retryAfterSeconds / 60
        )} minute(s) before trying again.`,
      },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(rateCheck.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        unlocked: false,
        code: "INVALID_PAYLOAD",
        messageId: "Format permintaan tidak valid.",
        messageEn: "Invalid request payload.",
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const parsed = UnlockRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        unlocked: false,
        code: "EMPTY_PIN",
        messageId: "Silakan masukkan PIN akses terlebih dahulu.",
        messageEn: "Please enter your access PIN.",
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const candidatePin = parsed.data.pin.trim();
  const isMatch = verifyPinConstantTime(candidatePin, serverPin);

  if (!isMatch) {
    const failure = recordPinFailure(clientIp);
    const status = failure.remainingAttempts === 0 ? 429 : 401;

    return NextResponse.json(
      {
        unlocked: false,
        code: failure.remainingAttempts === 0 ? "RATE_LIMITED" : "INVALID_PIN",
        remainingAttempts: failure.remainingAttempts,
        retryAfterSeconds: failure.retryAfterSeconds,
        messageId:
          failure.remainingAttempts === 0
            ? "Batas percobaan PIN terlampaui. Akses dikunci sementara selama 10 menit."
            : `PIN akses tidak sesuai (${failure.remainingAttempts} kesempatan tersisa).`,
        messageEn:
          failure.remainingAttempts === 0
            ? "Maximum PIN attempts reached. Access is temporarily locked for 10 minutes."
            : `Incorrect access PIN (${failure.remainingAttempts} attempt(s) remaining).`,
      },
      { status, headers: NO_STORE_HEADERS }
    );
  }

  // Authenticated: clear failed counter, fetch portfolio bundle & private phone
  clearPinFailures(clientIp);
  const bundle = await getPortfolioData();
  const privateContact = getPrivateContactFromEnv(
    bundle.profile.location_public
  );

  const sessionToken = createCvSessionToken(serverPin);
  const response = NextResponse.json(
    {
      unlocked: true,
      pinConfigured: true,
      privateContact,
      bundle,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );

  response.cookies.set({
    name: CV_SESSION_COOKIE_NAME,
    value: sessionToken,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: CV_SESSION_TTL_SECONDS,
  });

  return response;
}

/**
 * DELETE /api/cv/unlock
 * Explicitly locks `/cv-studio` by clearing the owner's HttpOnly session cookie.
 */
export async function DELETE() {
  const response = NextResponse.json(
    { unlocked: false },
    { status: 200, headers: NO_STORE_HEADERS }
  );

  response.cookies.set({
    name: CV_SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });

  return response;
}
