"use client";

import {
  ArrowUpRight,
  Compass,
  GitBranch,
  LineChart,
  Sigma,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { PillarName, PillarSkill } from "@/types/portfolio";

interface PillarsSectionProps {
  skills: PillarSkill[];
}

interface PillarMeta {
  key: PillarName;
  subtitleId: string;
  subtitleEn: string;
  summaryId: string;
  summaryEn: string;
  badgeBg: string;
  badgeFg: string;
  borderHover: string;
  Icon: typeof Sigma;
}

const PILLARS_CONFIG: PillarMeta[] = [
  {
    key: "Math",
    subtitleId: "Cara Berpikir",
    subtitleEn: "How I Think",
    summaryId:
      "Membedah persoalan ambigu secara kuantitatif melalui pemodelan persamaan diferensial, skema data terstruktur, dan pengujian statistik.",
    summaryEn:
      "Deconstructing complex problems systematically via PDE modeling, structured data schemas, and rigorous statistical validation.",
    badgeBg: "#EEF2FF",
    badgeFg: "#4F46E5",
    borderHover: "hover:border-indigo-200",
    Icon: Sigma,
  },
  {
    key: "Storytelling",
    subtitleId: "Cara Menyampaikan",
    subtitleEn: "How I Communicate",
    summaryId:
      "Menerjemahkan tabel mentah, riset primer, dan isu AI menjadi dashboard interaktif, liputan jurnalistik, serta narasi bisnis yang jernih.",
    summaryEn:
      "Translating raw numbers, primary-source research, and AI concepts into interactive dashboards, journalistic articles, and executive narratives.",
    badgeBg: "#FFF7ED",
    badgeFg: "#EA580C",
    borderHover: "hover:border-amber-200",
    Icon: LineChart,
  },
  {
    key: "Leadership",
    subtitleId: "Cara Mengarahkan",
    subtitleEn: "How I Guide",
    summaryId:
      "Merumuskan peta jalan program, mengelola anggaran taktis (RAB) & mitigasi risiko, serta mengarahkan keputusan berbasis evaluasi data.",
    summaryEn:
      "Setting strategic roadmaps, managing tactical budgets (RAB) & operational risk, and guiding decisions with measurable participant feedback.",
    badgeBg: "#F5F3FF",
    badgeFg: "#7C3AED",
    borderHover: "hover:border-violet-200",
    Icon: Compass,
  },
  {
    key: "Teamwork",
    subtitleId: "Cara Berkolaborasi",
    subtitleEn: "How I Execute",
    summaryId:
      "Menyelaraskan tim lintas fungsi—teknis, bisnis, redaksi, hingga mitra eksternal—menjadi produk dan eksekusi lapangan yang solid.",
    summaryEn:
      "Bridging technical, business, editorial, and external stakeholders to ship cohesive analytical products and seamless field execution.",
    badgeBg: "#ECFEFF",
    badgeFg: "#0891B2",
    borderHover: "hover:border-cyan-200",
    Icon: GitBranch,
  },
];

const ANALYTICAL_STACK = [
  { name: "Python", detail: "Pandas · NumPy · SciPy" },
  { name: "Power BI", detail: "Star-Schema · DAX" },
  { name: "SQL", detail: "DDL · DML · Querying" },
  { name: "Streamlit", detail: "Interactive Data Apps" },
  { name: "Scikit-Learn", detail: "Clustering · Regression" },
  { name: "Microsoft Excel", detail: "Modeling · Audit" },
  { name: "LaTeX", detail: "Mathematical Proofs" },
  { name: "Git & GitHub", detail: "Version Control" },
  { name: "Canva", detail: "Data Infographics" },
];

export function PillarsSection({ skills }: PillarsSectionProps) {
  const { pick, t } = useLanguage();

  return (
    <section
      id="pillars"
      className="scroll-mt-28 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Section Header */}
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600">
          {t("CARA SAYA BEKERJA", "HOW I WORK")}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
          {t(
            "Empat Pilar Kapabilitas yang Saling Menguatkan",
            "The 4 Core Capability Pillars"
          )}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {t(
            "Setiap karya dan kepemimpinan dibangun di titik temu antara ketelitian logika Matematika, kejelasan bercerita, arah strategis, dan eksekusi kolektif.",
            "Every project and leadership role sits at the intersection of mathematical precision, clear narrative, strategic direction, and collaborative execution."
          )}
        </p>
      </div>

      {/* 4-Pillar Glass Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS_CONFIG.map((pillar) => {
          const pillarSkills = skills.filter((s) => s.pillar === pillar.key);
          const IconComponent = pillar.Icon;

          return (
            <article
              key={pillar.key}
              className={`glass-card glass-card-interactive flex h-full flex-col justify-between rounded-3xl p-6 ${pillar.borderHover}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: pillar.badgeBg,
                      color: pillar.badgeFg,
                    }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-2xs"
                  >
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-indigo-950/5 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600">
                    {t(pillar.subtitleId, pillar.subtitleEn)}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-slate-950 sm:text-xl">
                  {pillar.key}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {t(pillar.summaryId, pillar.summaryEn)}
                </p>

                <ul className="mt-4 space-y-2.5 border-t border-indigo-100/80 pt-4">
                  {pillarSkills.slice(0, 4).map((skill) => (
                    <li key={skill.id} className="text-xs leading-snug">
                      <span className="block font-medium text-slate-800">
                        {skill.skillName}
                      </span>
                      {pick(skill.proof) && (
                        <span className="mt-0.5 block text-[11px] text-slate-500">
                          {pick(skill.proof)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between pt-2">
                <a
                  href="#work"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <span>{t("Lihat bukti proyek", "See project proof")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {/* Tools & Analytical Stack Strip (DESIGN.md Section 5) */}
      <div className="glass-card mt-8 rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Wrench className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {t("Instrumen & Analytical Stack", "Tools & Analytical Stack")}
              </h3>
              <p className="text-xs text-slate-500">
                {t(
                  "Perangkat utama untuk pemodelan data, visualisasi BI, dan kolaborasi tim",
                  "Core stack across quantitative modeling, BI dashboards, and team workflows"
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          {ANALYTICAL_STACK.map((tool) => (
            <div
              key={tool.name}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/85 px-3.5 py-2 transition-colors hover:border-indigo-200 hover:bg-white"
            >
              <span className="text-xs font-bold text-slate-900">{tool.name}</span>
              <span className="font-mono text-[11px] text-slate-500">
                {tool.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
