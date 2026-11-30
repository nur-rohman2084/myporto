import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import {
  CV_SESSION_COOKIE_NAME,
  getConfiguredServerPin,
  getPrivateContactFromEnv,
  verifyCvSessionToken,
  verifyPinConstantTime,
} from "@/lib/cv-auth";
import { PORTFOLIO_CACHE_TAG } from "@/lib/github";
import { getPortfolioData } from "@/lib/sheets";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
};

/**
 * POST /api/revalidate
 * Authenticated "Sync Data Sekarang" endpoint for `/cv-studio`.
 * Purges Next.js ISR cache (`portfolio-data` tag + `/` route) and returns
 * freshly fetched Google Sheets + GitHub rows immediately.
 */
export async function POST(request: NextRequest) {
  const serverPin = getConfiguredServerPin();
  if (!serverPin) {
    return NextResponse.json(
      {
        ok: false,
        messageId: "CV_ACCESS_PIN belum dikonfigurasi di server.",
        messageEn: "CV_ACCESS_PIN is not configured on the server.",
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const sessionToken = request.cookies.get(CV_SESSION_COOKIE_NAME)?.value;
  const headerPin = request.headers.get("x-cv-pin")?.trim() || "";

  const isCookieAuthorized = verifyCvSessionToken(sessionToken, serverPin);
  const isHeaderAuthorized =
    headerPin.length > 0 && verifyPinConstantTime(headerPin, serverPin);

  if (!isCookieAuthorized && !isHeaderAuthorized) {
    return NextResponse.json(
      {
        ok: false,
        messageId: "Sesi tidak terotorisasi. Silakan buka kunci PIN kembali.",
        messageEn: "Unauthorized session. Please unlock with your PIN again.",
      },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  // Purge Next.js ISR cache for both public portfolio and CV Studio
  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  revalidatePath("/");
  revalidatePath("/cv-studio");

  // Immediately pull fresh uncached data so the studio preview updates in real time
  const bundle = await getPortfolioData({ forceFresh: true });
  const privateContact = getPrivateContactFromEnv(
    bundle.profile.location_public
  );

  return NextResponse.json(
    {
      ok: true,
      syncedAt: new Date().toISOString(),
      privateContact,
      bundle,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
