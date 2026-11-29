"use client";

import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ProcessSection() {
  const { t } = useLanguage();

  const steps = [
    {
      num: "01",
      titleId: "Rumuskan Inti Masalah",
      titleEn: "Frame the Issue",
      descId:
        "Mengidentifikasi akar masalah bisnis atau kebijakan, memetakan kebutuhan pemangku kepentingan, dan menetapkan metrik keberhasilan yang terukur.",
      descEn:
        "Isolate the core business or policy bottleneck, align stakeholder expectations, and define measurable target metrics before touching raw data.",
    },
    {
      num: "02",
      titleId: "Logika Matematika & Data",
      titleEn: "Math & Data Rigor",
      descId:
        "Membangun struktur data bersih (Star-Schema, SQL, Python), menerapkan pemodelan kuantitatif/statistik, dan menguji konsistensi asumsi.",
      descEn:
        "Architect clean data models (Star-Schema, SQL, Python), apply statistical or PDE modeling, and stress-test analytical assumptions.",
    },
    {
      num: "03",
      titleId: "Sinkronisasi Lintas Tim",
      titleEn: "Cross-Team Sync",
      descId:
        "Menyelaraskan temuan teknis bersama rekan lintas divisi (produk, redaksi, operasional, hingga mitra eksternal) agar solusi realistis dieksekusi.",
      descEn:
        "Synthesize technical findings with cross-functional peers across product, editorial, and operations so recommendations remain practical.",
    },
    {
      num: "04",
      titleId: "Cerita Data & Eksekusi",
      titleEn: "Story & Decision Impact",
      descId:
        "Menyajikan rekomendasi dalam dashboard interaktif atau laporan ringkas yang langsung memandu keputusan strategis dengan jelas.",
      descEn:
        "Deliver clear interactive dashboards, executive briefs, and concrete next steps that empower non-technical leaders to act decisively.",
    },
  ];

  return (
    <section
      id="process"
      className="scroll-mt-28 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600">
          {t("METODOLOGI KERJA", "MY PROCESS")}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
          {t(
            "Alur Pemecahan Masalah Analitis & Kolaboratif",
            "Analytical & Collaborative Problem-Solving Flow"
          )}
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <div key={step.num} className="relative flex">
            <article className="glass-card glass-card-interactive relative flex w-full flex-col justify-between overflow-hidden rounded-3xl p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-brand-gradient font-mono text-3xl font-semibold tracking-tight opacity-75 sm:text-4xl">
                    {step.num}
                  </span>
                  {idx < steps.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-indigo-300 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-950 sm:text-lg">
                  {t(step.titleId, step.titleEn)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {t(step.descId, step.descEn)}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
