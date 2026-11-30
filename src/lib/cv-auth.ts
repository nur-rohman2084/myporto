import crypto from "node:crypto";
import type { NextRequest } from "next/server";

/* ============================================================================
 * Server-Only Security Utilities for `/cv-studio` (ARCHITECTURE.md Section 4)
 * - Strictly reads CV_ACCESS_PIN & PRIVATE_PHONE_NUMBER from server process.env
 * - Constant-time comparison via SHA-256 + crypto.timingSafeEqual
 * - Per-IP sliding-window rate limiter against brute-force PIN guessing
 * - Stateless HMAC-SHA256 HttpOnly cookie so serverless cold starts stay unlocked
 * ============================================================================ */

export const CV_SESSION_COOKIE_NAME = "rohman_cv_session";
export const CV_SESSION_TTL_SECONDS = 60 * 60 * 2; // 2 hours

const PLACEHOLDER_PINS = new Set([
  "",
  "isi_pin_rahasia_minimal_6_karakter",
  "your_secret_pin",
  "changeme",
]);

const PLACEHOLDER_PHONES = new Set(["", "+62...", "+62"]);

export interface PrivateContactPayload {
  phone: string;
  domicile: {
    id: string;
    en: string;
  };
  phoneConfigured: boolean;
}

/* ----------------------------------------------------------------------------
 * Per-IP Brute-Force Rate Limiter (5 failed attempts / 10 minutes)
 * ---------------------------------------------------------------------------- */

interface RateLimitEntry {
  failures: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_FAILED_ATTEMPTS = 5;

const failedAttemptsByIp = new Map<string, RateLimitEntry>();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "local-client";
}

export function checkPinRateLimit(ip: string): {
  allowed: boolean;
  remainingAttempts: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const entry = failedAttemptsByIp.get(ip);

  if (!entry || now >= entry.resetAt) {
    if (entry) failedAttemptsByIp.delete(ip);
    return {
      allowed: true,
      remainingAttempts: MAX_FAILED_ATTEMPTS,
      retryAfterSeconds: 0,
    };
  }

  if (entry.failures >= MAX_FAILED_ATTEMPTS) {
    return {
      allowed: false,
      remainingAttempts: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  return {
    allowed: true,
    remainingAttempts: MAX_FAILED_ATTEMPTS - entry.failures,
    retryAfterSeconds: 0,
  };
}

export function recordPinFailure(ip: string): {
  remainingAttempts: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const existing = failedAttemptsByIp.get(ip);

  if (!existing || now >= existing.resetAt) {
    const resetAt = now + RATE_LIMIT_WINDOW_MS;
    failedAttemptsByIp.set(ip, { failures: 1, resetAt });
    return {
      remainingAttempts: MAX_FAILED_ATTEMPTS - 1,
      retryAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000),
    };
  }

  existing.failures += 1;
  failedAttemptsByIp.set(ip, existing);
  return {
    remainingAttempts: Math.max(0, MAX_FAILED_ATTEMPTS - existing.failures),
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

export function clearPinFailures(ip: string): void {
  failedAttemptsByIp.delete(ip);
}

/* ----------------------------------------------------------------------------
 * Server PIN Configuration & Constant-Time Verification
 * ---------------------------------------------------------------------------- */

export function getConfiguredServerPin(): string | null {
  const raw = (process.env.CV_ACCESS_PIN ?? "").trim();
  if (PLACEHOLDER_PINS.has(raw) || raw.length < 4) {
    return null;
  }
  return raw;
}

/**
 * Verifies a candidate PIN against `process.env.CV_ACCESS_PIN` in constant time.
 * Both inputs are hashed with SHA-256 first so `crypto.timingSafeEqual` always
 * compares fixed 32-byte buffers without leaking the secret PIN's length.
 */
export function verifyPinConstantTime(
  candidatePin: string,
  expectedPin: string
): boolean {
  const candidateHash = crypto
    .createHash("sha256")
    .update(candidatePin, "utf8")
    .digest();
  const expectedHash = crypto
    .createHash("sha256")
    .update(expectedPin, "utf8")
    .digest();

  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

/* ----------------------------------------------------------------------------
 * Stateless HMAC-SHA256 Session Token (Survives Serverless Cold Starts)
 * ---------------------------------------------------------------------------- */

function deriveSigningKey(serverPin: string): Buffer {
  return crypto
    .createHash("sha256")
    .update(`rohman-cv-studio-v1:${serverPin}`, "utf8")
    .digest();
}

export function createCvSessionToken(serverPin: string): string {
  const expiresAtSec = Math.floor(Date.now() / 1000) + CV_SESSION_TTL_SECONDS;
  const payload = `exp=${expiresAtSec}`;
  const signature = crypto
    .createHmac("sha256", deriveSigningKey(serverPin))
    .update(payload, "utf8")
    .digest("hex");
  return `${expiresAtSec}.${signature}`;
}

export function verifyCvSessionToken(
  token: string | undefined | null,
  serverPin: string
): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [expRaw, providedSigHex] = parts;
  const expiresAtSec = Number(expRaw);
  if (!Number.isFinite(expiresAtSec)) return false;

  const nowSec = Math.floor(Date.now() / 1000);
  if (nowSec >= expiresAtSec) return false;

  const expectedSigHex = crypto
    .createHmac("sha256", deriveSigningKey(serverPin))
    .update(`exp=${expiresAtSec}`, "utf8")
    .digest("hex");

  const providedBuf = Buffer.from(providedSigHex, "utf8");
  const expectedBuf = Buffer.from(expectedSigHex, "utf8");
  if (providedBuf.length !== expectedBuf.length) return false;

  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

/* ----------------------------------------------------------------------------
 * Private Contact Reader (Server Environment Only)
 * ---------------------------------------------------------------------------- */

export function getPrivateContactFromEnv(
  fallbackDomicile: { id: string; en: string }
): PrivateContactPayload {
  const rawPhone = (process.env.PRIVATE_PHONE_NUMBER ?? "").trim();
  const phoneConfigured = !PLACEHOLDER_PHONES.has(rawPhone);

  const domicileId =
    (process.env.PRIVATE_DOMICILE_ID ?? "").trim() || fallbackDomicile.id;
  const domicileEn =
    (process.env.PRIVATE_DOMICILE_EN ?? "").trim() || fallbackDomicile.en;

  return {
    phone: phoneConfigured ? rawPhone : "",
    domicile: {
      id: domicileId,
      en: domicileEn,
    },
    phoneConfigured,
  };
}
