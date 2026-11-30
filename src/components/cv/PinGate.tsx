"use client";

import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface PinGateProps {
  onUnlockSubmit: (pin: string) => Promise<void>;
  isSubmitting: boolean;
  errorMessage: string | null;
  pinConfigured: boolean;
}

export function PinGate({
  onUnlockSubmit,
  isSubmitting,
  errorMessage,
  pinConfigured,
}: PinGateProps) {
  const { lang, setLang, t } = useLanguage();
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!pin.trim() || isSubmitting) return;
    await onUnlockSubmit(pin);
  };

  return (
    <div className="mx-auto flex min-h-[82vh] max-w-md flex-col justify-center px-4 py-12 print:hidden">
      {/* Top Bar: Back to Public Portfolio + ID | EN Switcher */}
      <div className="mb-5 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs backdrop-blur-md transition-colors hover:bg-white hover:text-indigo-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t("Kembali ke Portofolio", "Back to Portfolio")}</span>
        </Link>

        <div
          role="group"
          aria-label={t("Pemilih Bahasa", "Language Switcher")}
          className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50/70 p-0.5"
        >
          <button
            type="button"
            onClick={() => setLang("id")}
            aria-pressed={lang === "id"}
            className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition ${
              lang === "id"
                ? "bg-indigo-950 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition ${
              lang === "en"
                ? "bg-indigo-950 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* Centered Glass PIN Lock Card */}
      <div className="glass-card-elevated rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="btn-aurora flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white">
            <KeyRound className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-600">
              PRIVATE OWNER STUDIO
            </p>
            <h1 className="font-display text-xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-2xl">
              {t("Auto-CV ATS Studio", "Auto-CV ATS Studio")}
            </h1>
          </div>
        </div>

        <p className="mt-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
          {t(
            "Ruang kerja privat khusus pemilik untuk menyusun dan mencetak CV ATS 1 halaman A4 otomatis dari Google Sheets tanpa mengekspos nomor WhatsApp ke publik.",
            "Owner-only workspace to tailor and export 1-page A4 ATS-ready CVs directly from Google Sheets while keeping private phone credentials off the public web."
          )}
        </p>

        {!pinConfigured && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs leading-relaxed text-amber-900"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                {t(
                  "Variabel CV_ACCESS_PIN belum disetel di server",
                  "Server variable CV_ACCESS_PIN is not configured yet"
                )}
              </p>
              <p className="mt-0.5 text-amber-800">
                {t(
                  "Tambahkan CV_ACCESS_PIN dan PRIVATE_PHONE_NUMBER pada menu Settings → Environment Variables di Vercel (atau .env.local), lalu Redeploy.",
                  "Add CV_ACCESS_PIN and PRIVATE_PHONE_NUMBER in Vercel Settings → Environment Variables (or .env.local), then Redeploy."
                )}
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="cv-access-pin"
              className="block font-mono text-xs font-medium text-slate-700"
            >
              {t("PIN Akses Pemilik", "Owner Access PIN")}
            </label>
            <div className="relative mt-1.5">
              <input
                id="cv-access-pin"
                name="pin"
                type={showPin ? "text" : "password"}
                autoComplete="current-password"
                required
                disabled={isSubmitting}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder={t("Masukkan PIN rahasia...", "Enter secret PIN...")}
                className="w-full rounded-2xl border border-indigo-200/90 bg-white px-4 py-3 pr-11 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPin((prev) => !prev)}
                aria-label={
                  showPin
                    ? t("Sembunyikan PIN", "Hide PIN")
                    : t("Tampilkan PIN", "Show PIN")
                }
                className="absolute inset-y-0 right-2.5 inline-flex cursor-pointer items-center justify-center px-2 text-slate-400 transition-colors hover:text-slate-700"
              >
                {showPin ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50/95 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-rose-800"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !pin.trim()}
            className="btn-aurora flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-55"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t("Memverifikasi PIN...", "Verifying PIN...")}</span>
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t("Buka Kunci CV Studio", "Unlock CV Studio")}</span>
              </>
            )}
          </button>
        </form>

        <p className="mt-5 border-t border-indigo-100/80 pt-3.5 text-center font-mono text-[11px] text-slate-500">
          {t(
            "Dilindungi timingSafeEqual · Rate-Limit Aktif · Cookie HttpOnly",
            "Protected by timingSafeEqual · Rate-Limited · HttpOnly Session"
          )}
        </p>
      </div>
    </div>
  );
}
