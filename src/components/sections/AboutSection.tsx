"use client";

import { GraduationCap } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import type { PortfolioProfile } from "@/types/portfolio";

interface AboutSectionProps {
  profile: PortfolioProfile;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const { pick, t } = useLanguage();

  const quickStats = [
    {
      value: "90%",
      label: t("Tingkat Kepuasan Peserta", "Event Satisfaction Rate"),
      detail: t("70+ peserta Future Leader School", "Across 70+ FLS attendees"),
    },
    {
      value: "100+",
      label: t("Data & Karya Terverifikasi", "Data & Entries Audited"),
      detail: t("Kompetisi nasional & survei kampus", "National competitions & surveys"),
    },
    {
      value: "20+",
      label: t("Tim Lintas Divisi Dipimpin", "Cross-Div Team Coordinated"),
      detail: t("Operasional lapangan & RAB taktis", "Field execution & tactical budget"),
    },
  ];

  return (
    <section
      id="about"
      className="aurora-band scroll-mt-28 border-y border-white/75 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Positioning Title + 3 Quick Metric Tiles */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="fade-up" delay={0}>
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                {pick(profile.about_title)}
              </h2>
            </ScrollReveal>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {quickStats.map((stat, idx) => (
                <ScrollReveal
                  key={stat.value}
                  variant="fade-up"
                  delay={80 + idx * 90}
                  className="glass-card rounded-2xl p-4"
                >
                  <p className="font-mono text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-800">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-600">
                    {stat.detail}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right Column: Narrative + Academic Credentials */}
          <ScrollReveal variant="fade-up" delay={140} className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              {pick(profile.about_narrative)}
            </p>

            <div className="glass-card mt-6 rounded-2xl p-4 sm:p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-2xs">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-950 sm:text-base">
                      {pick(profile.education_uni)}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-blue-800">
                      {pick(profile.education_period)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-700 sm:text-sm">
                    {pick(profile.education_major)}
                  </p>
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-200/80 pt-2.5 text-xs text-slate-600">
                    <span>{pick(profile.education_hs)}</span>
                    <span className="font-mono">{pick(profile.education_hs_period)}</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
