"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Lock,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { PortfolioProfile } from "@/types/portfolio";

interface FooterProps {
  profile: PortfolioProfile;
}

export function Footer({ profile }: FooterProps) {
  const { pick, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-28 relative border-t border-white/80 bg-white/55 pt-14 pb-10 backdrop-blur-md sm:pt-20 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Clean Contact Card (Zero Phone Number Exposure per RULES.md Section 2.1) */}
        <div className="glass-card rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Collaboration Pitch & Direct Channels */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
                {t("MARI TERHUBUNG", "LET'S CONNECT")}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t(
                  "Siap Berkontribusi dalam Magang Data, Bisnis & Strategi",
                  "Ready to Contribute to Data, Business & Strategy Teams"
                )}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {t(
                  "Tertarik mendiskusikan peluang magang, proyek riset kuantitatif, atau kolaborasi program kepemimpinan? Hubungi langsung melalui Email atau LinkedIn.",
                  "Interested in discussing internship opportunities, quantitative research projects, or collaborative initiatives? Reach out directly via Email or LinkedIn."
                )}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 sm:text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100/90 px-3.5 py-1.5 text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                  <span>{pick(profile.location_public)}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{t("Respons Cepat < 24 Jam", "Fast Response < 24h")}</span>
                </span>
              </div>
            </div>

            {/* Right Column: Elevated Action Box */}
            <div className="glass-card-elevated rounded-3xl p-6 lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t("KONTAK LANGSUNG", "DIRECT CONTACT")}
              </p>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5">
                <span className="truncate font-mono text-xs font-semibold text-slate-800 sm:text-sm">
                  {profile.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={t("Salin alamat email", "Copy email address")}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{t("Tersalin", "Copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t("Salin", "Copy")}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    "Internship / Collaboration Opportunity — Mohamad Nur Rohman"
                  )}`}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0B0F19] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t("Kirim Email Sekarang", "Send Email Directly")}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Discreet Owner Lock Link to /cv-studio */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 px-2 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.full_name.en}.{" "}
            {t(
              "Dirancang dengan kejelasan analitis.",
              "Built with analytical clarity."
            )}
          </p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-slate-400">
              Mathematics @ UNS
            </span>
            <Link
              href="/cv-studio"
              aria-label={t(
                "Ruang CV Privat Pemilik (Terkunci PIN)",
                "Owner Private CV Studio (PIN Protected)"
              )}
              title={t("Owner CV Studio", "Owner CV Studio")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/80 bg-white/70 text-slate-400 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
