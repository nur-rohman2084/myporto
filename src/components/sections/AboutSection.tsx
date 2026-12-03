"use client";

import { GraduationCap } from "lucide-react";
import { useEffect, useRef } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import {
  EASE_MOTION,
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from "@/lib/motion";
import type { PortfolioProfile } from "@/types/portfolio";

interface AboutSectionProps {
  profile: PortfolioProfile;
}

const QUICK_STATS_META = [
  {
    key: "satisfaction",
    target: 90,
    suffix: "%",
    labelId: "Tingkat Kepuasan Peserta",
    labelEn: "Event Satisfaction Rate",
    detailId: "70+ peserta Future Leader School",
    detailEn: "Across 70+ FLS attendees",
  },
  {
    key: "audited",
    target: 100,
    suffix: "+",
    labelId: "Data & Karya Terverifikasi",
    labelEn: "Data & Entries Audited",
    detailId: "Kompetisi nasional & survei kampus",
    detailEn: "National competitions & surveys",
  },
  {
    key: "team",
    target: 20,
    suffix: "+",
    labelId: "Tim Lintas Divisi Dipimpin",
    labelEn: "Cross-Div Team Coordinated",
    detailId: "Operasional lapangan & RAB taktis",
    detailEn: "Field execution & tactical budget",
  },
] as const;

export function AboutSection({ profile }: AboutSectionProps) {
  const { pick, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const counterRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  // Repeatable count-up animation for 90%, 100+, 20+ whenever #about enters viewport
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const activeTweens: gsap.core.Tween[] = [];

      const runCounters = () => {
        activeTweens.forEach((tw) => tw.kill());
        activeTweens.length = 0;

        QUICK_STATS_META.forEach((stat, idx) => {
          const el = counterRefs.current[idx];
          if (!el) return;

          const counter = { value: 0 };
          el.textContent = `0${stat.suffix}`;
          const tw = gsap.to(counter, {
            value: stat.target,
            duration: 1.05,
            delay: idx * 0.08,
            ease: EASE_MOTION,
            snap: { value: 1 },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.value)}${stat.suffix}`;
            },
          });
          activeTweens.push(tw);
        });
      };

      const resetCounters = () => {
        activeTweens.forEach((tw) => tw.kill());
        activeTweens.length = 0;
        QUICK_STATS_META.forEach((stat, idx) => {
          const el = counterRefs.current[idx];
          if (el) el.textContent = `0${stat.suffix}`;
        });
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top 88%",
        end: "bottom 10%",
        invalidateOnRefresh: true,
        onEnter: runCounters,
        onEnterBack: runCounters,
        onLeave: resetCounters,
        onLeaveBack: resetCounters,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="aurora-band scroll-mt-28 border-y border-slate-200/80 py-16 sm:scroll-mt-32 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Positioning Title + 3 Quick Metric Tiles */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="fade-up" delay={0}>
              <h2 className="text-3xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-4xl">
                {pick(profile.about_title)}
              </h2>
            </ScrollReveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {QUICK_STATS_META.map((stat, idx) => (
                <ScrollReveal
                  key={stat.key}
                  variant="fade-up"
                  delay={70 + idx * 85}
                  className="glass-card rounded-2xl p-5"
                >
                  <p
                    ref={(el) => {
                      counterRefs.current[idx] = el;
                    }}
                    className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-slate-950 sm:text-3xl"
                  >
                    {stat.target}
                    {stat.suffix}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-slate-800">
                    {t(stat.labelId, stat.labelEn)}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-600">
                    {t(stat.detailId, stat.detailEn)}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right Column: Narrative + Academic Credentials */}
          <ScrollReveal variant="fade-up" delay={140} className="lg:col-span-6">
            <p className="text-base leading-relaxed text-slate-700 sm:text-[1.0625rem]">
              {pick(profile.about_narrative)}
            </p>

            <div className="glass-card mt-8 rounded-2xl p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-950 sm:text-base">
                      {pick(profile.education_uni)}
                    </h3>
                    <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                      {pick(profile.education_period)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-700 sm:text-sm">
                    {pick(profile.education_major)}
                  </p>
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-slate-200/80 pt-3 text-xs text-slate-600">
                    <span>{pick(profile.education_hs)}</span>
                    <span className="font-mono tabular-nums">{pick(profile.education_hs_period)}</span>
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
