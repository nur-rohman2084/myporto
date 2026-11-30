"use client";

import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Printer,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { CvStudioTrack, DataSourceDiagnostics } from "@/types/portfolio";

interface CvControlBarProps {
  track: CvStudioTrack;
  onTrackChange: (track: CvStudioTrack) => void;
  onPrint: () => void;
  onSyncNow: () => Promise<void>;
  onLockStudio: () => Promise<void>;
  isSyncing: boolean;
  syncFeedback: string | null;
  diagnostics: DataSourceDiagnostics;
  phoneConfigured: boolean;
}

const STUDIO_TRACK_OPTIONS: {
  value: CvStudioTrack;
  labelId: string;
  labelEn: string;
}[] = [
  {
    value: "all",
    labelId: "All-Rounder",
    labelEn: "All-Rounder",
  },
  {
    value: "data",
    labelId: "Data & Business Analyst",
    labelEn: "Data & Business Analyst",
  },
  {
    value: "leadership",
    labelId: "Leadership, Strategy & MT",
    labelEn: "Leadership, Strategy & MT",
  },
];

export function CvControlBar({
  track,
  onTrackChange,
  onPrint,
  onSyncNow,
  onLockStudio,
  isSyncing,
  syncFeedback,
  diagnostics,
  phoneConfigured,
}: CvControlBarProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="sticky top-3 z-40 mx-auto max-w-5xl px-3 sm:px-6 print:hidden">
      <div className="glass-card-elevated rounded-3xl p-3.5 sm:p-4">
        {/* Top Row: Back Link + Source Status + Sync + Lock + Print CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-indigo-50/60 hover:text-indigo-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("Portofolio Publik", "Public Portfolio")}</span>
            </Link>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                diagnostics.sheets === "live"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-indigo-50 text-indigo-700"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  diagnostics.sheets === "live"
                    ? "bg-emerald-500"
                    : "bg-indigo-500"
                }`}
              />
              <span>
                {diagnostics.sheets === "live"
                  ? t("Sheets Live (6/6 Tab)", "Sheets Live (6/6 Tabs)")
                  : diagnostics.sheets === "partial-live"
                    ? `Sheets Partial (${diagnostics.liveTabsLoaded.length}/6)`
                    : t("Data Cadangan Terkurasi", "Curated Fallback Seed")}
              </span>
            </span>

            {!phoneConfigured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-800">
                <AlertCircle className="h-3 w-3" aria-hidden="true" />
                <span>
                  {t(
                    "PRIVATE_PHONE_NUMBER belum diisi",
                    "PRIVATE_PHONE_NUMBER unset"
                  )}
                </span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onSyncNow}
              disabled={isSyncing}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-indigo-50/70 hover:text-indigo-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-indigo-600 ${
                  isSyncing ? "animate-spin" : ""
                }`}
                aria-hidden="true"
              />
              <span>
                {isSyncing
                  ? t("Menyinkronkan...", "Syncing...")
                  : t("Sync Data Sekarang", "Sync Sheets Now")}
              </span>
            </button>

            <button
              type="button"
              onClick={onLockStudio}
              aria-label={t("Kunci kembali CV Studio", "Lock CV Studio")}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t("Kunci", "Lock")}</span>
            </button>

            <button
              type="button"
              onClick={onPrint}
              className="btn-aurora inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-white sm:text-sm"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("Cetak / Simpan PDF", "Print / Save PDF")}</span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Language Toggle (ID | EN) + 3-Track Selector */}
        <div className="mt-3 flex flex-col gap-2.5 border-t border-indigo-100/80 pt-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Language Toggle */}
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
              {t("Bahasa CV:", "CV Language:")}
            </span>
            <div
              role="group"
              aria-label={t("Pilih Bahasa CV", "Select CV Language")}
              className="inline-flex rounded-full border border-indigo-100 bg-indigo-50/70 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang("id")}
                aria-pressed={lang === "id"}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                  lang === "id"
                    ? "bg-indigo-950 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Indonesia
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                  lang === "en"
                    ? "bg-indigo-950 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Position Track Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
              {t("Fokus Posisi:", "Target Track:")}
            </span>
            {STUDIO_TRACK_OPTIONS.map((opt) => {
              const active = track === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onTrackChange(opt.value)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                    active
                      ? "btn-aurora text-white"
                      : "border border-indigo-100 bg-white text-slate-600 hover:bg-indigo-50/50 hover:text-slate-900"
                  }`}
                >
                  {t(opt.labelId, opt.labelEn)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Sync Confirmation Toast */}
        {syncFeedback && (
          <div
            role="status"
            className="mt-2.5 flex items-center gap-1.5 rounded-2xl bg-emerald-50/90 px-3 py-1.5 text-xs font-medium text-emerald-800"
          >
            <CheckCircle2
              className="h-3.5 w-3.5 shrink-0 text-emerald-600"
              aria-hidden="true"
            />
            <span>{syncFeedback}</span>
          </div>
        )}
      </div>
    </header>
  );
}
