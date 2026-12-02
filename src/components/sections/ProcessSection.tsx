"use client";

import {
  ArrowRight,
  Compass,
  LineChart,
  Sigma,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export function ProcessSection() {
  const { t } = useLanguage();

  const steps = [
    {
      id: "frame",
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
      Icon: LineChart,
      titleId: "Cerita Data & Eksekusi",
      titleEn: "Story & Decision Impact",
      descId:
        "Menyajikan rekomendasi dalam dashboard interaktif atau laporan ringkas yang memandu keputusan.",
      descEn:
        "Deliver interactive dashboards and executive briefs that empower leaders to act decisively.",
    },
  ];

  return (
    <section
      id="process"
      className="scroll-mt-28 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <ScrollReveal variant="fade-up" className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
          {t(
            "Alur Pemecahan Masalah Analitis & Kolaboratif",
            "Analytical & Collaborative Problem-Solving Flow"
          )}
        </h2>
      </ScrollReveal>

      <ScrollReveal
        variant="fade-up"
        delay={80}
        className="glass-card mt-8 divide-y divide-slate-200/80 rounded-3xl p-6 sm:grid sm:grid-cols-2 sm:divide-y-0 sm:gap-6 sm:p-8 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/75 lg:gap-0"
      >
        {steps.map((step, idx) => {
          const StepIcon = step.Icon;
          return (
            <ScrollReveal
              key={step.id}
              variant="fade-up"
              delay={120 + idx * 90}
              className="py-4 first:pt-0 last:pb-0 sm:py-0 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                  <StepIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                {idx < steps.length - 1 && (
                  <ArrowRight
                    className="hidden h-4 w-4 text-slate-400 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="mt-3.5 text-base font-semibold text-slate-950">
                {t(step.titleId, step.titleEn)}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {t(step.descId, step.descEn)}
              </p>
            </ScrollReveal>
          );
        })}
      </ScrollReveal>
    </section>
  );
}
