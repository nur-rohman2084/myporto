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
import { ScrollReveal } from "@/components/ui/ScrollReveal";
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
      className="aurora-band scroll-mt-28 relative border-t border-white/80 pt-14 pb-10 sm:scroll-mt-32 sm:pt-20 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Clean Contact Card (Un-nested single glass container) */}
        <ScrollReveal
          variant="fade-up"
          className="glass-card rounded-3xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Collaboration Pitch & Direct Channels */}
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                {t(
                  "Siap Berkontribusi dalam Magang Data, Bisnis & Strategi",
                  "Ready to Contribute to Data, Business & Strategy Teams"
                )}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
                {t(
                  "Tertarik mendiskusikan peluang magang, proyek riset kuantitatif, atau kolaborasi program kepemimpinan? Hubungi langsung melalui Email atau LinkedIn.",
                  "Interested in discussing internship opportunities, quantitative research projects, or collaborative initiatives? Reach out directly via Email or LinkedIn."
                )}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-slate-700 sm:text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 text-slate-800">
                  <MapPin className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
                  <span>{pick(profile.location_public)}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" />
                  <span>{t("Respons Cepat < 24 Jam", "Fast Response < 24h")}</span>
                </span>
              </div>
            </div>

            {/* Right Column: Direct Action Area (Separated by clean divider, not a nested card) */}
            <div className="border-t border-slate-200/80 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
                {t("KONTAK LANGSUNG", "DIRECT CONTACT")}
              </p>
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/90 bg-white/90 px-3.5 py-2.5">
                <span className="truncate font-mono text-xs font-semibold text-slate-900 sm:text-sm">
                  {profile.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={t("Salin alamat email", "Copy email address")}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-800 transition-colors hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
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
                  className="btn-aurora lando-trigger inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="lando-roll">
                    <span className="lando-roll-text">
                      {t("Kirim Email Sekarang", "Send Email Directly")}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lando-trigger inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <img
                      src="/images/linkedin.webp"
                      alt=""
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 object-contain"
                    />
                    <span className="lando-roll">
                      <span className="lando-roll-text">LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lando-trigger inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span className="lando-roll">
                      <span className="lando-roll-text">GitHub</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lando-trigger inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <img
                      src="/images/instagram.webp"
                      alt=""
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 object-contain"
                    />
                    <span className="lando-roll">
                      <span className="lando-roll-text">Instagram</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom Copyright & Discreet Owner Lock Link to /cv-studio */}
        <ScrollReveal
          variant="fade-up"
          delay={100}
          className="mt-8 flex flex-col items-center justify-between gap-3 px-2 text-xs font-medium text-slate-600 sm:flex-row"
        >
          <p>
            © {new Date().getFullYear()} {pick(profile.full_name)}.{" "}
            {t(
              "Dirancang dengan kejelasan analitis.",
              "Built with analytical clarity."
            )}
          </p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium text-slate-600">
              {t("Matematika @ UNS", "Mathematics @ UNS")}
            </span>
            <Link
              href="/cv-studio"
              aria-label={t(
                "Ruang CV Privat Pemilik (Terkunci PIN)",
                "Owner Private CV Studio (PIN Protected)"
              )}
              title={t("Owner CV Studio", "Owner CV Studio")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-white/85 text-slate-600 transition-colors hover:border-slate-400 hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
