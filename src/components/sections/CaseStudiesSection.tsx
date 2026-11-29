"use client";

import {
  ArrowUpRight,
  BookOpen,
  Code2,
  ExternalLink,
  Layers,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CaseStudyVisual } from "@/components/sections/CaseStudyVisual";
import { useLanguage } from "@/context/LanguageContext";
import type { CaseStudy, PillarName } from "@/types/portfolio";

interface CaseStudiesSectionProps {
  caseStudies: CaseStudy[];
  githubUsername?: string;
}

const FILTER_OPTIONS: Array<"All" | PillarName> = [
  "All",
  "Math",
  "Storytelling",
  "Leadership",
  "Teamwork",
];

const PILLAR_CHIP_STYLE: Record<PillarName, string> = {
  Math: "bg-[#EEF2FF] text-[#4F46E5]",
  Storytelling: "bg-[#FFF7ED] text-[#EA580C]",
  Leadership: "bg-[#F5F3FF] text-[#7C3AED]",
  Teamwork: "bg-[#ECFEFF] text-[#0891B2]",
};

export function CaseStudiesSection({
  caseStudies,
  githubUsername = "nur-rohman2084",
}: CaseStudiesSectionProps) {
  const { pick, t } = useLanguage();
  const [selectedPillar, setSelectedPillar] = useState<"All" | PillarName>("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const featuredItems = caseStudies.filter((c) => c.featuredWeb);
  const filteredStudies =
    selectedPillar === "All"
      ? featuredItems
      : featuredItems.filter((item) => item.pillars.includes(selectedPillar));

  // Keyboard Escape + Body scroll lock + Accessible focus on modal open
  useEffect(() => {
    if (!activeStudy) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveStudy(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeStudy]);

  return (
    <section
      id="work"
      className="scroll-mt-28 border-y border-white/70 bg-[var(--bg-section-alt)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Link to GitHub Lab */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
              {t("KARYA & STUDI KASUS", "FEATURED WORK")}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t(
                "Studi Kasus Terpilih & Proyek Kolaboratif",
                "Selected Case Studies & Collaborative Projects"
              )}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t(
                "Klik kartu proyek untuk membedah struktur lengkap: Masalah, Pendekatan Matematika/Analitik, Peran Tim, dan Rekomendasi Berdampak.",
                "Select any project card to inspect the full Problem → Analytical Approach → Teamwork & Role → Key Story & Impact breakdown."
              )}
            </p>
          </div>

          <a
            href="#codelab"
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:self-auto"
          >
            <Code2 className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
            <span>{t("Buka GitHub Lab", "GitHub Code Lab")}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Pillar Filter Pills */}
        <div
          role="group"
          aria-label={t("Filter berdasarkan pilar", "Filter case studies by pillar")}
          className="mt-7 flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = selectedPillar === option;
            const label =
              option === "All" ? t("Semua Proyek", "All Work") : option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedPillar(option)}
                aria-pressed={isActive}
                className={`min-h-9 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  isActive
                    ? "bg-[#0B0F19] text-white shadow-xs"
                    : "border border-slate-200/90 bg-white/80 text-slate-600 hover:bg-white hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* 3-Column Case Study Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((study) => (
            <article
              key={study.slug}
              className="glass-card glass-card-interactive group flex h-full flex-col overflow-hidden rounded-3xl p-3.5"
            >
              {/* Inner Pastel Analytical Preview Stage */}
              <div className="glass-inner-stage h-48 w-full overflow-hidden rounded-2xl border border-white/80">
                <CaseStudyVisual slug={study.slug} />
              </div>

              {/* Card Copy */}
              <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {study.pillars.map((pillar) => (
                        <span
                          key={pillar}
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${PILLAR_CHIP_STYLE[pillar]}`}
                        >
                          {pillar}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-xs text-slate-400">
                      {study.period}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-600">
                    {pick(study.title)}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {pick(study.insight)}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200/75 pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {study.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-slate-100/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                    {study.techStack.length > 3 && (
                      <span className="rounded-lg bg-slate-100/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500">
                        +{study.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveStudy(study)}
                    className="mt-3.5 inline-flex min-h-10 w-full cursor-pointer items-center justify-between rounded-2xl bg-slate-900/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-[#0B0F19] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span>
                      {t("Bedah Studi Kasus Lengkap", "Read Full Case Study")}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Elevated Glass Modal (01 Problem -> 02 Approach -> 03 Teamwork -> 04 Impact) */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop Scrim */}
          <div
            onClick={() => setActiveStudy(null)}
            aria-hidden="true"
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs transition-opacity"
          />

          {/* Modal Panel */}
          <div className="glass-card-elevated relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeStudy.pillars.map((pillar) => (
                    <span
                      key={pillar}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${PILLAR_CHIP_STYLE[pillar]}`}
                    >
                      {pillar}
                    </span>
                  ))}
                  <span className="font-mono text-xs font-medium text-slate-500">
                    · {activeStudy.period}
                  </span>
                </div>
                <h3
                  id="case-study-modal-title"
                  className="mt-2.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl"
                >
                  {pick(activeStudy.title)}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveStudy(null)}
                aria-label={t("Tutup detail studi kasus", "Close case study modal")}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* 4-Part HR Case Study Architecture (PRD.md FR-04 & DESIGN.md Section 5.5) */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-indigo-500">
                    01
                  </span>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    {t("Latar Belakang Masalah", "Problem Context")}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {pick(activeStudy.problem)}
                </p>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/45 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-indigo-600">
                    02
                  </span>
                  <Layers className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    {t(
                      "Pendekatan Matematika & Analitik",
                      "Math & Analytical Approach"
                    )}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {pick(activeStudy.approach)}
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-100 bg-cyan-50/40 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-cyan-700">
                    03
                  </span>
                  <Users className="h-3.5 w-3.5 text-cyan-700" aria-hidden="true" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    {t("Kolaborasi Tim & Peran Saya", "Teamwork & My Role")}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {pick(activeStudy.myRole)}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-100 bg-amber-50/45 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-amber-700">
                    04
                  </span>
                  <BookOpen className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                    {t("Temuan Kunci & Dampak", "Key Story & Impact")}
                  </h4>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {pick(activeStudy.insight)}
                </p>
              </div>
            </div>

            {/* Footer: Tech Stack + Action Links */}
            <div className="mt-6 flex flex-col gap-4 border-t border-slate-200/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {activeStudy.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {activeStudy.liveUrl && (
                  <a
                    href={activeStudy.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0F19] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B]"
                  >
                    <span>{t("Buka Demo Interaktif", "Live Demo")}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {activeStudy.githubRepo && (
                  <a
                    href={`https://github.com/${githubUsername}/${activeStudy.githubRepo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t("Repositori Kode", "GitHub Repo")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {activeStudy.docUrl && (
                  <a
                    href={activeStudy.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    <span>{t("Dokumen Riset", "Read Report")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
