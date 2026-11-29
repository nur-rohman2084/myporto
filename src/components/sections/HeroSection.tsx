"use client";

import { ArrowUpRight, Mail, Sparkles, TrendingUp } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import type { PortfolioProfile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: PortfolioProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const { pick, t } = useLanguage();

  const ecosystemBadges = [
    "Universitas Sebelas Maret",
    "Google Student Ambassador '25",
    "Novo Club Batch 4",
    "LPM Kentingan",
  ];

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column (7/12): HR 15-Second Positioning */}
        <div className="lg:col-span-7">
          {/* Availability Status Pill */}
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-emerald-200/80 bg-white/85 px-3.5 py-1.5 shadow-xs backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            </span>
            <span className="truncate font-mono text-[11px] font-medium text-slate-700 sm:text-xs">
              {pick(profile.availability_badge)}
            </span>
          </div>

          {/* Overline Greeting */}
          <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
            {t("HALO, SAYA", "HELLO, I'M")}
          </p>

          {/* Primary Name (H1) */}
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {pick(profile.full_name)}
          </h1>

          {/* Gradient Capability Role */}
          <p className="text-brand-gradient mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {pick(profile.headline)}
          </p>

          {/* Core Brand Statement & Executive Bio */}
          <p className="mt-4 text-base font-medium leading-relaxed text-slate-800 sm:text-lg">
            {pick(profile.subheadline)}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {pick(profile.bio_short)}
          </p>

          {/* Primary & Secondary Pill CTAs (Strictly NO Public Download CV Button per RULES.md) */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0B0F19] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>{t("Jelajahi Studi Kasus", "Explore My Work")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>{t("Terhubung di LinkedIn", "Connect on LinkedIn")}</span>
              <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(
                "Internship / Collaboration Inquiry — Mohamad Nur Rohman"
              )}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-white/70 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Mail className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              <span>{t("Kirim Email", "Send Email")}</span>
            </a>
          </div>

          {/* Ecosystem Credentials Strip */}
          <div className="mt-9 border-t border-slate-200/80 pt-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              {t("EKOSISTEM & AFILIASI UTAMA", "CREDENTIAL ECOSYSTEM")}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold text-slate-600 sm:text-sm">
              {ecosystemBadges.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span className="transition-colors hover:text-slate-900">
                    {item}
                  </span>
                  {idx < ecosystemBadges.length - 1 && (
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5/12): Soft Glass Portrait Frame + Floating Data Micro-Cards */}
        <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px]">
            {/* Soft Rotated Glass Backplate (DESIGN.md Section 5.2) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rotate-3 rounded-3xl border border-white/90 bg-gradient-to-br from-indigo-100/65 via-white/55 to-violet-100/65 shadow-[var(--shadow-glass)]"
            />

            {/* Upright Crisp Portrait Glass Card (Transparent Cutout on Luminous Stage) */}
            <div className="glass-card relative h-full w-full overflow-hidden rounded-3xl p-2.5">
              <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#EDE9FE]">
                {/* Soft Luminous Halo Behind Subject */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-8 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-white/90 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-indigo-200/50 blur-2xl"
                />
                {/* Subtle Analytical Coordinate Grid Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.22]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                <Image
                  src="/images/rohman-portrait.webp"
                  alt="Mohamad Nur Rohman — Mathematics Universitas Sebelas Maret, Google Student Ambassador, Head of Division Novo Club"
                  fill
                  priority
                  sizes="(max-width: 768px) 340px, 380px"
                  className="object-contain object-bottom pt-3 drop-shadow-[0_14px_24px_rgba(15,23,42,0.12)]"
                />

                {/* Soft bottom glassblend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-indigo-950/10 via-transparent to-transparent"
                />
              </div>
            </div>

            {/* Floating Card 1 (Top Right): Google Student Ambassador & Novo Club */}
            <div className="glass-card-elevated absolute -top-4 -right-2 z-10 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-right-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-mono text-xs font-bold text-slate-900">
                  GSA &apos;25 · Novo HoD
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  {t("4 Pilar Kapabilitas", "4 Core Pillars")}
                </p>
              </div>
            </div>

            {/* Floating Card 2 (Bottom Right): Sparkline Metric Card (DESIGN.md Section 5.2) */}
            <div className="glass-card-elevated absolute -bottom-5 -left-2 z-10 w-56 rounded-2xl p-3.5 sm:-right-6 sm:left-auto">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    {t("Kepuasan Program", "Event Satisfaction")}
                  </p>
                  <p className="mt-0.5 font-mono text-xl font-bold tracking-tight text-slate-900">
                    90%+
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                  <TrendingUp className="h-3 w-3" aria-hidden="true" />
                  <span>70+ {t("Peserta", "Peers")}</span>
                </span>
              </div>

              {/* Crisp Vector Sparkline SVG */}
              <svg
                viewBox="0 0 180 42"
                className="mt-2 h-9 w-full overflow-visible"
                role="img"
                aria-label={t(
                  "Grafik tren kepuasan peserta 90 persen ke atas",
                  "Sparkline trend showing 90 percent plus participant satisfaction"
                )}
              >
                <defs>
                  <linearGradient id="heroSparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="heroSparkStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="60%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                <path
                  d="M 4 34 C 28 32, 42 26, 66 25 C 90 24, 106 14, 132 13 C 148 12, 160 6, 176 5 L 176 40 L 4 40 Z"
                  fill="url(#heroSparkFill)"
                />
                <path
                  d="M 4 34 C 28 32, 42 26, 66 25 C 90 24, 106 14, 132 13 C 148 12, 160 6, 176 5"
                  fill="none"
                  stroke="url(#heroSparkStroke)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="176" cy="5" r="3.5" fill="#10B981" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
