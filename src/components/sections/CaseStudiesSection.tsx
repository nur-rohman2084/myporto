"use client";

import {
  ArrowUpRight,
  BookOpen,
  Code2,
  ExternalLink,
  FileCheck2,
  Layers,
  Mail,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { CaseStudyVisual } from "@/components/sections/CaseStudyVisual";
import { PILLAR_FILTER_EVENT } from "@/components/sections/PillarsSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { localizePeriod, localizePillarName } from "@/lib/i18n-format";
import { refreshScrollTrigger } from "@/lib/motion";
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

// High-contrast WCAG AA pillar chip tokens (>= 4.5:1, zero purple slop)
const PILLAR_CHIP_STYLE: Record<PillarName, string> = {
  Math: "bg-[#EFF6FF] text-[#1D4ED8]",
  Storytelling: "bg-[#FFF7ED] text-[#C2410C]",
  Leadership: "bg-[#ECFDF5] text-[#047857]",
  Teamwork: "bg-[#ECFEFF] text-[#0E7490]",
};

// Verified live public GitHub repositories under nur-rohman2084 (prevents 404 on unpushed CMS slugs)
const VERIFIED_LIVE_GITHUB_REPOS = new Set([
  "pemodelan-matematika",
  "arsip1.0",
  "datsa",
]);

function getVerifiedRepoSlug(slug: string | null): string | null {
  if (!slug) return null;
  const clean = slug.trim();
  return VERIFIED_LIVE_GITHUB_REPOS.has(clean.toLowerCase()) ? clean : null;
}

const ARTIFACT_PROVENANCE_NOTE: Record<
  string,
  { id: string; en: string }
> = {
  "visbi-marketing-bi": {
    id: "Arsip Dashboard Power BI & Dek Eksekutif VISBI 2026",
    en: "VISBI 2026 Power BI Dashboard & Executive Deck Archive",
  },
  "ipm-clustering-streamlit": {
    id: "Notebook Klasterisasi K-Means BPS 38 Provinsi & Naskah Kebijakan",
    en: "BPS 38-Province K-Means Notebook & Policy Brief Archive",
  },
  "sensor-nonlinear-real-analysis": {
    id: "Naskah Ilmiah Analisis Real & Simulasi 600 Replikasi Monte Carlo",
    en: "Real Analysis Paper & 600-Run Monte Carlo Simulation Archive",
  },
  "saku-sehat-gojek-case": {
    id: "Dokumen PRD Saku Sehat & Dek Studi Kasus Bisnis",
    en: "Saku Sehat Full PRD & Business Case Deck Archive",
  },
  "smart-thermal-plate": {
    id: "Laporan TBP Pemodelan PDE Fourier–Laplace & Notebook Python",
    en: "Fourier–Laplace PDE Modeling Report & Python Notebook Archive",
  },
};

export function CaseStudiesSection({
  caseStudies,
  githubUsername = "nur-rohman2084",
}: CaseStudiesSectionProps) {
  const { lang, pick, t } = useLanguage();
  const { stopScroll, startScroll } = useSmoothScroll();
  const [selectedPillar, setSelectedPillar] = useState<"All" | PillarName>("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const modalPanelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const isInitialFilterMount = useRef(true);

  const featuredItems = caseStudies.filter((c) => c.featuredWeb);
  const filteredStudies =
    selectedPillar === "All"
      ? featuredItems
      : featuredItems.filter((item) => item.pillars.includes(selectedPillar));

  // Refresh GSAP ScrollTrigger positions whenever #work filter tab changes
  useEffect(() => {
    if (isInitialFilterMount.current) {
      isInitialFilterMount.current = false;
      return;
    }
    refreshScrollTrigger();
  }, [selectedPillar]);

  // Listen for pillar filter clicks from PillarsSection ("Filter <Pillar> projects ↗")
  useEffect(() => {
    const handlePillarFilter = (event: Event) => {
      const custom = event as CustomEvent<PillarName>;
      if (custom.detail) {
        setSelectedPillar(custom.detail);
      }
    };
    window.addEventListener(PILLAR_FILTER_EVENT, handlePillarFilter);
    return () =>
      window.removeEventListener(PILLAR_FILTER_EVENT, handlePillarFilter);
  }, []);

  // Keyboard Escape + Tab Focus Trap + Lenis & Body scroll lock + Focus restoration on close
  useEffect(() => {
    if (!activeStudy) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stopScroll();
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveStudy(null);
        return;
      }

      if (event.key === "Tab" && modalPanelRef.current) {
        const focusable = modalPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      startScroll();
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [activeStudy, stopScroll, startScroll]);

  const activeVerifiedRepo = activeStudy
    ? getVerifiedRepoSlug(activeStudy.githubRepo)
    : null;
  const hasPublicLink = Boolean(
    activeStudy &&
      (activeStudy.liveUrl || activeVerifiedRepo || activeStudy.docUrl)
  );

  return (
    <section
      id="work"
      className="aurora-band scroll-mt-28 border-y border-white/75 py-14 sm:scroll-mt-32 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Link to GitHub Lab */}
        <ScrollReveal
          variant="fade-up"
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
              {t(
                "Studi Kasus Terpilih & Proyek Kolaboratif",
                "Selected Case Studies & Collaborative Projects"
              )}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t(
                "Klik kartu proyek untuk membedah Masalah, Pendekatan Matematika/Analitik, Peran Tim, dan Dampak Keputusan.",
                "Select any project card to inspect the Problem → Analytical Approach → Teamwork & Role → Key Story & Impact breakdown."
              )}
            </p>
          </div>

          <a
            href="#codelab"
            className="lando-trigger inline-flex items-center gap-1.5 self-start rounded-full border border-slate-200/90 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 sm:self-auto"
          >
            <Code2 className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
            <span className="lando-roll">
              <span className="lando-roll-text">
                {t("Buka GitHub Lab", "GitHub Code Lab")}
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </ScrollReveal>

        {/* Pillar Filter Pills */}
        <ScrollReveal variant="fade-up" delay={70}>
          <div
            role="group"
            aria-label={t("Filter berdasarkan pilar", "Filter case studies by pillar")}
            className="mt-7 flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedPillar === option;
              const label =
                option === "All"
                  ? t("Semua Proyek", "All Work")
                  : localizePillarName(option, lang);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedPillar(option)}
                  aria-pressed={isActive}
                  className={`min-h-9 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isActive
                      ? "btn-aurora text-white"
                      : "border border-slate-200/90 bg-white/85 text-slate-700 hover:bg-white hover:text-slate-950"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 3-Column Case Study Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((study, idx) => {
            const extraTech = study.techStack.slice(3);
            return (
              <ScrollReveal
                key={study.slug}
                variant="fade-up"
                delay={(idx % 3) * 90}
                className="h-full"
              >
                <article className="case-card glass-card glass-card-interactive group flex h-full flex-col overflow-hidden rounded-3xl">
                  {/* Flush Top Analytical Preview Stage (Lando Helmets-inspired ellipse sheen + 1.04 scale) */}
                  <div className="glass-inner-stage relative h-48 w-full overflow-hidden border-b border-slate-200/70">
                    <div
                      aria-hidden="true"
                      className="case-stage-sheen pointer-events-none absolute inset-0 z-10"
                    />
                    <div className="case-stage-inner relative z-20 h-full w-full">
                      <CaseStudyVisual slug={study.slug} />
                    </div>
                  </div>

                  {/* Card Copy */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {study.pillars.map((pillar) => (
                            <span
                              key={pillar}
                              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${PILLAR_CHIP_STYLE[pillar]}`}
                            >
                              {localizePillarName(pillar, lang)}
                            </span>
                          ))}
                        </div>
                        <span className="font-mono text-xs font-medium text-slate-600">
                          {localizePeriod(study.period, lang)}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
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
                            className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                        {extraTech.length > 0 && (
                          <span
                            title={extraTech.join(", ")}
                            className="rounded-lg bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-600"
                          >
                            +{extraTech.length}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          lastTriggerRef.current = e.currentTarget;
                          setActiveStudy(study);
                        }}
                        className="lando-trigger mt-3.5 inline-flex min-h-10 w-full cursor-pointer items-center justify-between rounded-2xl bg-slate-900/[0.05] px-3.5 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      >
                        <span className="lando-roll">
                          <span className="lando-roll-text">
                            {t("Bedah Studi Kasus Lengkap", "Read Full Case Study")}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Portal Modal rendered at document.body (z-[70] above sticky Navbar z-40) */}
      {activeStudy &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            data-lenis-prevent
            className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
          >
            {/* Backdrop Scrim */}
            <div
              onClick={() => setActiveStudy(null)}
              aria-hidden="true"
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
            />

            {/* Modal Panel */}
            <div
              ref={modalPanelRef}
              data-lenis-prevent
              className="glass-card-elevated relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl p-5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {activeStudy.pillars.map((pillar) => (
                      <span
                        key={pillar}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${PILLAR_CHIP_STYLE[pillar]}`}
                      >
                        {localizePillarName(pillar, lang)}
                      </span>
                    ))}
                    <span className="font-mono text-xs font-medium text-slate-600">
                      · {localizePeriod(activeStudy.period, lang)}
                    </span>
                  </div>
                  <h3
                    id="case-study-modal-title"
                    className="mt-2.5 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
                  >
                    {pick(activeStudy.title)}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveStudy(null)}
                  aria-label={t(
                    "Tutup detail studi kasus",
                    "Close case study modal"
                  )}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* 4-Part HR Case Study Architecture */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-800">
                      01
                    </span>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      {t("Latar Belakang Masalah", "Problem Context")}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {pick(activeStudy.problem)}
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-blue-50/45 p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-800">
                      02
                    </span>
                    <Layers
                      className="h-3.5 w-3.5 text-blue-800"
                      aria-hidden="true"
                    />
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
                    <span className="font-mono text-xs font-bold text-cyan-800">
                      03
                    </span>
                    <Users
                      className="h-3.5 w-3.5 text-cyan-800"
                      aria-hidden="true"
                    />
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
                    <span className="font-mono text-xs font-bold text-amber-800">
                      04
                    </span>
                    <BookOpen
                      className="h-3.5 w-3.5 text-amber-800"
                      aria-hidden="true"
                    />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      {t("Temuan Kunci & Dampak", "Key Story & Impact")}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {pick(activeStudy.insight)}
                  </p>
                </div>
              </div>

              {/* Footer: Tech Stack + Verified Action Links or Provenance Status */}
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
                      className="btn-aurora inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white"
                    >
                      <span>{t("Buka Demo Interaktif", "Live Demo")}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {activeVerifiedRepo && (
                    <a
                      href={`https://github.com/${githubUsername}/${activeVerifiedRepo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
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
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                    >
                      <span>{t("Dokumen Riset", "Read Report")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {!hasPublicLink && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/90 px-3 py-1.5 font-mono text-xs font-medium text-slate-700">
                        <FileCheck2
                          className="h-3.5 w-3.5 text-blue-800"
                          aria-hidden="true"
                        />
                        <span>
                          {ARTIFACT_PROVENANCE_NOTE[activeStudy.slug]
                            ? t(
                                ARTIFACT_PROVENANCE_NOTE[activeStudy.slug].id,
                                ARTIFACT_PROVENANCE_NOTE[activeStudy.slug].en
                              )
                            : t(
                                "Arsip Laporan & Dataset Terdokumentasi",
                                "Documented Report & Dataset Archive"
                              )}
                        </span>
                      </span>
                      <a
                        href={`mailto:nurrhmn2084@gmail.com?subject=${encodeURIComponent(
                          `Artifact Request: ${pick(activeStudy.title)}`
                        )}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-50"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {t("Minta Dokumen Lengkap", "Request Full Artifact")}
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
