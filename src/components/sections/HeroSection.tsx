"use client";

import { ArrowUpRight, Mail, Sparkles, TrendingUp } from "lucide-react";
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
      className="relative mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-22 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column (7/12): HR 15-Second Positioning */}
        <div className="lg:col-span-7">
          {/* Availability Status Pill */}
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-indigo-200/70 bg-white/80 px-3.5 py-1.5 shadow-xs backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            </span>
            <span className="truncate font-mono text-[11px] font-medium text-slate-700 sm:text-xs">
              {pick(profile.availability_badge)}
            </span>
          </div>

          {/* Overline Greeting */}
          <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600">
            {t("PORTOFOLIO EKSEKUTIF · HALO, SAYA", "EXECUTIVE PORTFOLIO · HELLO, I'M")}
          </p>

          {/* Primary Name (H1 — Modern Swiss Outfit Display) */}
          <h1 className="font-display mt-2 text-4xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {pick(profile.full_name)}
          </h1>

          {/* Gradient Capability Role */}
          <p className="font-display text-brand-gradient mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
            {pick(profile.headline)}
          </p>

          {/* Core Brand Statement & Executive Bio */}
          <p className="mt-4 text-base font-medium leading-relaxed text-slate-800 sm:text-[1.0625rem]">
            {pick(profile.subheadline)}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[0.96875rem]">
            {pick(profile.bio_short)}
          </p>

          {/* Primary & Secondary Pill CTAs (Strictly NO Public Download CV Button per RULES.md) */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#work"
              className="btn-aurora inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-[-0.01em] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>{t("Jelajahi Studi Kasus", "Explore My Work")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-indigo-100 bg-white/85 px-5 py-3 text-sm font-medium text-slate-800 shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <span>{t("Terhubung di LinkedIn", "Connect on LinkedIn")}</span>
              <ArrowUpRight className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(
                "Internship / Collaboration Inquiry — Mohamad Nur Rohman"
              )}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-white/70 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <Mail className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span>{t("Kirim Email", "Send Email")}</span>
            </a>
          </div>

          {/* Ecosystem Credentials Strip */}
          <div className="mt-9 border-t border-indigo-200/50 pt-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-900/50">
              {t("EKOSISTEM & AFILIASI UTAMA", "CREDENTIAL ECOSYSTEM")}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-slate-700 sm:text-sm">
              {ecosystemBadges.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span className="transition-colors hover:text-indigo-700">
                    {item}
                  </span>
                  {idx < ecosystemBadges.length - 1 && (
                    <span className="text-indigo-300" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (5/12): Luminous 3D Aurora Portrait Stage + Floating Micro-Cards */}
        <div className="relative mx-auto w-full max-w-[348px] sm:max-w-[368px] lg:col-span-5">
          {/* Explicit Height Container (Eliminates 0px aspect-ratio collapse across all browsers) */}
          <div className="relative mx-auto h-[410px] w-full sm:h-[455px]">
            {/* Layer 1: 3D Ambient Indigo-Violet-Sky Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-indigo-500/30 via-violet-500/25 to-sky-400/25 blur-2xl"
            />

            {/* Layer 2: Soft 3D Rotated Glass Backplate */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rotate-[3.5deg] rounded-[28px] border border-white/85 bg-gradient-to-br from-indigo-200/80 via-violet-200/60 to-sky-200/70 shadow-lg backdrop-blur-md"
            />

            {/* Layer 3: Upright Crisp Glass Frame */}
            <div className="glass-card absolute inset-0 overflow-hidden rounded-[28px] p-2.5">
              {/* Layer 4: Inner Indigo-Violet 3D Studio Stage */}
              <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-gradient-to-b from-[#DBEAFE] via-[#E0E7FF] to-[#DDD6FE]">
                {/* Studio Radial Spotlight Behind Head & Shoulders */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-white/85 blur-2xl"
                />
                {/* Deep Indigo-Violet 3D Rim Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 left-1/2 h-52 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/30 via-violet-500/35 to-sky-400/30 blur-2xl"
                />

                {/* Subtle 3D Concentric Orbital Rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full border border-white/65"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-1/2 h-76 w-76 -translate-x-1/2 rounded-full border border-indigo-500/15"
                />

                {/* Analytical Coordinate Grid Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(99,102,241,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.22) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* Transparent WebP Portrait (Direct img with explicit dimensions = guaranteed visible) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rohman-portrait.webp"
                  alt="Mohamad Nur Rohman — Mathematics Universitas Sebelas Maret, Google Student Ambassador, Head of Division Novo Club"
                  width={450}
                  height={600}
                  fetchPriority="high"
                  decoding="async"
                  className="relative z-10 h-full w-full select-none object-contain object-bottom pt-3 drop-shadow-[0_18px_28px_rgba(30,27,75,0.22)]"
                />

                {/* Subtle Bottom Glass Blend */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-indigo-950/15 via-transparent to-transparent"
                />
              </div>
            </div>

            {/* Floating Card 1 (Top Right): Google Student Ambassador & Novo Club */}
            <div className="glass-card-elevated absolute -top-4 -right-2 z-30 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-right-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-xs">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-mono text-xs font-semibold text-slate-900">
                  GSA &apos;25 · Novo HoD
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  {t("4 Pilar Kapabilitas", "4 Core Pillars")}
                </p>
              </div>
            </div>

            {/* Floating Card 2 (Bottom Right): Sparkline Metric Card */}
            <div className="glass-card-elevated absolute -bottom-5 -left-2 z-30 w-56 rounded-2xl p-3.5 sm:-right-6 sm:left-auto">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    {t("Kepuasan Program", "Event Satisfaction")}
                  </p>
                  <p className="mt-0.5 font-mono text-xl font-semibold tracking-tight text-slate-900">
                    90%+
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                  <TrendingUp className="h-3 w-3" aria-hidden="true" />
                  <span>70+ {t("Peserta", "Peers")}</span>
                </span>
              </div>

              {/* Clean Analytical SVG Sparkline */}
              <svg
                viewBox="0 0 180 38"
                className="mt-2 h-8 w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroSparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 32 L36 27 L72 22 L108 16 L144 10 L178 4 L178 36 L2 36 Z"
                  fill="url(#heroSparkFill)"
                />
                <path
                  d="M2 32 L36 27 L72 22 L108 16 L144 10 L178 4"
                  fill="none"
                  stroke="#4F46E5"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="178" cy="4" r="3.5" fill="#4F46E5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
