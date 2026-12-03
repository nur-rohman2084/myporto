"use client";

import {
  ArrowUpRight,
  Compass,
  GitBranch,
  LineChart,
  Sigma,
  Wrench,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { localizePillarName, localizeSkillName } from "@/lib/i18n-format";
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
  Icon: typeof Sigma;
}

const PILLARS_CONFIG: PillarMeta[] = [
  {
    key: "Math",
    subtitleId: "Cara Berpikir",
    subtitleEn: "How I Think",
    summaryId:
      "Membedah masalah secara kuantitatif melalui pemodelan PDE, skema data terstruktur, dan uji statistik.",
    summaryEn:
      "Deconstructing problems systematically via PDE modeling, structured data schemas, and statistical validation.",
    badgeBg: "#EFF6FF",
    badgeFg: "#1D4ED8",
    Icon: Sigma,
  },
  {
    key: "Storytelling",
    subtitleId: "Cara Menyampaikan",
    subtitleEn: "How I Communicate",
    summaryId:
      "Menerjemahkan data mentah dan riset primer menjadi dashboard interaktif, liputan jurnalistik, serta narasi keputusan.",
    summaryEn:
      "Translating raw data and primary research into interactive dashboards, journalistic articles, and decision briefs.",
    badgeBg: "#FFF7ED",
    badgeFg: "#C2410C",
    Icon: LineChart,
  },
  {
    key: "Leadership",
    subtitleId: "Cara Mengarahkan",
    subtitleEn: "How I Guide",
    summaryId:
      "Merumuskan peta jalan program, mengelola anggaran taktis (RAB), serta memandu keputusan berbasis evaluasi.",
    summaryEn:
      "Setting strategic roadmaps, managing tactical budgets (RAB), and guiding decisions with measurable feedback.",
    badgeBg: "#ECFDF5",
    badgeFg: "#047857",
    Icon: Compass,
  },
  {
    key: "Teamwork",
    subtitleId: "Cara Berkolaborasi",
    subtitleEn: "How I Execute",
    summaryId:
      "Menyelaraskan tim lintas fungsi—teknis, bisnis, redaksi, dan mitra eksternal—menjadi eksekusi yang solid.",
    summaryEn:
      "Bridging technical, business, editorial, and external stakeholders to ship cohesive analytical products.",
    badgeBg: "#ECFEFF",
    badgeFg: "#0E7490",
    Icon: GitBranch,
  },
];

const ANALYTICAL_STACK = [
  {
    name: "Python",
    detailId: "Pandas · NumPy · SciPy",
    detailEn: "Pandas · NumPy · SciPy",
  },
  {
    name: "Power BI",
    detailId: "Star-Schema · DAX",
    detailEn: "Star-Schema · DAX",
  },
  {
    name: "SQL",
    detailId: "DDL · DML · Kueri Relasional",
    detailEn: "DDL · DML · Relational Querying",
  },
  {
    name: "Streamlit",
    detailId: "Aplikasi Data Interaktif",
    detailEn: "Interactive Data Apps",
  },
  {
    name: "Scikit-Learn",
    detailId: "Klasterisasi · Regresi ML",
    detailEn: "Clustering · Regression",
  },
  {
    name: "Microsoft Excel",
    detailId: "Pemodelan · Audit Data",
    detailEn: "Modeling · Data Audit",
  },
  {
    name: "LaTeX",
    detailId: "Naskah & Bukti Matematis",
    detailEn: "Mathematical Typesetting",
  },
  {
    name: "Git & GitHub",
    detailId: "Kontrol Versi Kolaboratif",
    detailEn: "Version Control",
  },
];

export const PILLAR_FILTER_EVENT = "rohman-portfolio:filter-pillar";

export function PillarsSection({ skills }: PillarsSectionProps) {
  const { lang, pick, t } = useLanguage();

  const handleSelectPillarProof = (pillar: PillarName) => {
    window.dispatchEvent(
      new CustomEvent<PillarName>(PILLAR_FILTER_EVENT, { detail: pillar })
    );
  };

  return (
    <section
      id="pillars"
      className="scroll-mt-28 mx-auto max-w-6xl px-4 py-16 sm:scroll-mt-32 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Section Header */}
      <ScrollReveal variant="fade-up" className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-4xl">
          {t(
            "Empat Pilar Kapabilitas Utama",
            "The 4 Core Capability Pillars"
          )}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          {t(
            "Setiap karya dan kepemimpinan dibangun di titik temu antara ketelitian logika Matematika, kejelasan bercerita, arah strategis, dan eksekusi tim.",
            "Every project and leadership role sits at the intersection of mathematical precision, clear narrative, strategic direction, and team execution."
          )}
        </p>
      </ScrollReveal>

      {/* 4-Pillar Bento Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS_CONFIG.map((pillar, idx) => {
          const pillarSkills = skills.filter((s) => s.pillar === pillar.key);
          const IconComponent = pillar.Icon;
          const indexLabel = String(idx + 1).padStart(2, "0");

          return (
            <ScrollReveal
              key={pillar.key}
              as="article"
              variant="fade-up"
              delay={idx * 85}
              className="glass-card flex h-full flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: pillar.badgeBg,
                      color: pillar.badgeFg,
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                  >
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="whitespace-nowrap rounded-lg bg-slate-100 px-2 py-1 font-mono text-[11px] font-medium text-slate-700">
                      {t(pillar.subtitleId, pillar.subtitleEn)}
                    </span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {indexLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-950 sm:text-xl">
                  {localizePillarName(pillar.key, lang)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {t(pillar.summaryId, pillar.summaryEn)}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4">
                  {pillarSkills.slice(0, 3).map((skill) => (
                    <li key={skill.id} className="text-xs leading-snug">
                      <span className="block font-semibold text-slate-800">
                        {localizeSkillName(skill.skillName, lang)}
                      </span>
                      {pick(skill.proof) && (
                        <span className="mt-0.5 block text-xs text-slate-600">
                          {pick(skill.proof)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between pt-2">
                <a
                  href="#work"
                  onClick={() => handleSelectPillarProof(pillar.key)}
                  className="lando-trigger inline-flex items-center gap-1 rounded-lg py-1 text-xs font-semibold text-[#1D4ED8] transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <span className="lando-roll">
                    <span className="lando-roll-text">
                      {t(
                        `Filter proyek ${localizePillarName(pillar.key, lang)}`,
                        `Filter ${pillar.key} projects`
                      )}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Tools & Analytical Stack Bento Bar */}
      <ScrollReveal
        variant="fade-up"
        delay={120}
        className="glass-card mt-8 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1D4ED8]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-slate-950">
              {t("Instrumen & Analytical Stack", "Tools & Analytical Stack")}
            </h3>
            <p className="text-xs text-slate-600">
              {t(
                "Perangkat utama untuk pemodelan data, visualisasi BI, dan kolaborasi tim",
                "Core stack across quantitative modeling, BI dashboards, and team workflows"
              )}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {ANALYTICAL_STACK.map((tool) => (
            <div
              key={tool.name}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-2"
            >
              <span className="text-xs font-semibold text-slate-900">{tool.name}</span>
              <span className="font-mono text-xs text-slate-600">
                {t(tool.detailId, tool.detailEn)}
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
