"use client";

import { Compass, LineChart, Sigma, Users } from "lucide-react";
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

export function ProcessSection() {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressLineRef = useRef<SVGPathElement | null>(null);
  const arrowPathRefs = useRef<Array<SVGPathElement | null>>([]);

  const steps = [
    {
      id: "frame",
      num: "01",
      Icon: Compass,
      titleId: "Rumuskan Inti Masalah",
      titleEn: "Frame the Issue",
      descId:
        "Mengidentifikasi akar masalah bisnis atau kebijakan dan menetapkan metrik target yang terukur.",
      descEn:
        "Isolate the core business or policy bottleneck and define measurable target metrics upfront.",
    },
    {
      id: "math",
      num: "02",
      Icon: Sigma,
      titleId: "Logika Matematika & Data",
      titleEn: "Math & Data Rigor",
      descId:
        "Membangun struktur data bersih (Star-Schema, SQL, Python) serta menguji pemodelan kuantitatif.",
      descEn:
        "Architect clean data models (Star-Schema, SQL, Python) and stress-test statistical assumptions.",
    },
    {
      id: "sync",
      num: "03",
      Icon: Users,
      titleId: "Sinkronisasi Lintas Tim",
      titleEn: "Cross-Team Sync",
      descId:
        "Menyelaraskan temuan teknis bersama rekan produk, redaksi, dan operasional agar realistis dieksekusi.",
      descEn:
        "Align technical findings across product, editorial, and operations so solutions remain actionable.",
    },
    {
      id: "story",
      num: "04",
      Icon: LineChart,
      titleId: "Cerita Data & Eksekusi",
      titleEn: "Story & Decision Impact",
      descId:
        "Menyajikan rekomendasi dalam dashboard interaktif atau laporan ringkas yang memandu keputusan.",
      descEn:
        "Deliver interactive dashboards and executive briefs that empower leaders to act decisively.",
    },
  ];

  useEffect(() => {
    const card = cardRef.current;
    if (!card || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // 1. Sequential repeatable reveal for the 4 steps
      const validSteps = stepRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );

      if (validSteps.length > 0) {
        const playSteps = (fromTop: boolean) => {
          gsap.fromTo(
            validSteps,
            {
              opacity: 0,
              y: fromTop ? -18 : 22,
              willChange: "transform, opacity",
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.68,
              stagger: 0.1,
              ease: EASE_MOTION,
              overwrite: "auto",
              clearProps: "transform,willChange",
            }
          );
        };

        const resetSteps = (forTop: boolean) => {
          gsap.killTweensOf(validSteps);
          gsap.set(validSteps, { opacity: 0, y: forTop ? -18 : 22 });
        };

        const rect = card.getBoundingClientRect();
        const inViewNow =
          rect.top < window.innerHeight * 0.94 && rect.bottom > window.innerHeight * 0.06;
        if (inViewNow) {
          playSteps(false);
        } else {
          resetSteps(rect.bottom <= window.innerHeight * 0.06);
        }

        ScrollTrigger.create({
          trigger: card,
          start: "top 90%",
          end: "bottom 6%",
          invalidateOnRefresh: true,
          onEnter: () => playSteps(false),
          onEnterBack: () => playSteps(true),
          onLeave: () => resetSteps(true),
          onLeaveBack: () => resetSteps(false),
          onRefresh: (self) => {
            if (self.isActive) {
              gsap.killTweensOf(validSteps);
              gsap.set(validSteps, {
                opacity: 1,
                y: 0,
                clearProps: "transform,willChange",
              });
            }
          },
        });
      }

      // 2. Scroll-synchronized SVG line + directional arrow drawing (stroke-dashoffset)
      const drawTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 82%",
          end: "center 52%",
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      const progressLine = progressLineRef.current;
      if (progressLine) {
        const lineLen = progressLine.getTotalLength();
        gsap.set(progressLine, {
          strokeDasharray: lineLen,
          strokeDashoffset: lineLen,
        });
        drawTimeline.to(
          progressLine,
          { strokeDashoffset: 0, ease: "none", duration: 1 },
          0
        );
      }

      arrowPathRefs.current.forEach((arrowPath, idx) => {
        if (!arrowPath) return;
        const len = arrowPath.getTotalLength();
        gsap.set(arrowPath, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        drawTimeline.to(
          arrowPath,
          { strokeDashoffset: 0, ease: "none", duration: 0.3 },
          0.12 + idx * 0.28
        );
      });
    }, card);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      className="scroll-mt-28 mx-auto max-w-6xl px-4 py-12 sm:scroll-mt-32 sm:px-6 sm:py-16 lg:px-8"
    >
      <ScrollReveal variant="fade-up" className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
          {t(
            "Alur Pemecahan Masalah Analitis & Kolaboratif",
            "Analytical & Collaborative Problem-Solving Flow"
          )}
        </h2>
      </ScrollReveal>

      <div
        ref={cardRef}
        className="glass-card relative mt-8 overflow-hidden rounded-3xl p-6 sm:p-8"
      >
        {/* Scroll-Synced Top Analytical Flow Line (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none mb-5 hidden lg:block"
        >
          <svg
            viewBox="0 0 1000 18"
            className="h-4 w-full"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 12 9 L 988 9"
              stroke="#E2E8F0"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />
            <path
              ref={progressLineRef}
              d="M 12 9 L 988 9"
              stroke="#1D4ED8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="12" cy="9" r="3.5" fill="#1D4ED8" />
            <circle cx="337" cy="9" r="3.5" fill="#1D4ED8" />
            <circle cx="663" cy="9" r="3.5" fill="#1D4ED8" />
            <circle cx="988" cy="9" r="3.5" fill="#047857" />
          </svg>
        </div>

        <div className="divide-y divide-slate-200/80 sm:grid sm:grid-cols-2 sm:gap-6 sm:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200/75">
          {steps.map((step, idx) => {
            const StepIcon = step.Icon;
            return (
              <div
                key={step.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                className="py-4 first:pt-0 last:pb-0 sm:py-0 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                      <StepIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {step.num}
                    </span>
                  </div>

                  {idx < steps.length - 1 && (
                    <svg
                      viewBox="0 0 42 16"
                      className="hidden h-4 w-10 shrink-0 lg:block"
                      aria-hidden="true"
                      fill="none"
                    >
                      <path
                        d="M 2 8 L 38 8 M 32 3 L 38 8 L 32 13"
                        stroke="#CBD5E1"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        ref={(el) => {
                          arrowPathRefs.current[idx] = el;
                        }}
                        d="M 2 8 L 38 8 M 32 3 L 38 8 L 32 13"
                        stroke="#1D4ED8"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>

                <h3 className="mt-3.5 text-base font-semibold text-slate-950">
                  {t(step.titleId, step.titleEn)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {t(step.descId, step.descEn)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
