"use client";

import { ArrowUpRight, ExternalLink, FolderGit2, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { refreshScrollTrigger } from "@/lib/motion";
import type { GitHubLabRepo, Language } from "@/types/portfolio";

interface GitHubLabSectionProps {
  repos: GitHubLabRepo[];
  githubUrl: string;
}

const LANGUAGE_DOT_COLORS: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  HTML: "#E34C26",
  R: "#198CE7",
};

const BILINGUAL_REPO_COPY: Record<
  string,
  {
    title: { id: string; en: string };
    desc: { id: string; en: string };
    stackLabel?: string;
  }
> = {
  "pemodelan-matematika": {
    title: {
      id: "Pemodelan Matematika — Simulasi Karhutla RDA 2D",
      en: "Mathematical Modeling — 2D RDA Peat-Fire Simulation",
    },
    desc: {
      id: "Simulasi numerik PDE Reaksi–Difusi–Adveksi (RDA) 2D penyebaran kebakaran lahan gambut Kalimantan Tengah menggunakan data angin/kelembapan ERA5 & hotspot satelit VIIRS.",
      en: "Numerical 2D Reaction–Diffusion–Advection (RDA) PDE simulation for Central Kalimantan peatland fire spread using ERA5 wind/soil-moisture & VIIRS satellite hotspots.",
    },
    stackLabel: "Jupyter · Python",
  },
  "arsip1.0": {
    title: {
      id: "Archive Academy — Platform EdTech Kearsipan Gamifikasi",
      en: "Archive Academy — Gamified EdTech Platform",
    },
    desc: {
      id: "Aplikasi web pembelajaran kearsipan bergamifikasi berbasis React, Express.js REST API, dan SQLite dengan peta interaktif 8 pos siswa serta dashboard analitik pengajar.",
      en: "Full-stack gamified archiving learning platform built with React, Express.js REST API, and SQLite featuring an interactive 8-turret student map and teacher analytics dashboard.",
    },
    stackLabel: "TypeScript · React",
  },
  datsa: {
    title: {
      id: "Datsa — Estimator Beban & Tarif Listrik Rumah Tangga ML",
      en: "Datsa — Household Power & Tariff ML Estimator",
    },
    desc: {
      id: "Aplikasi web regresi linier Python & Scikit-Learn untuk memprediksi beban konsumsi listrik rumah tangga serta klasifikasi golongan tarif berdasarkan profil perangkat.",
      en: "Python & Scikit-Learn linear regression web application predicting household electrical load and tariff classification across appliance usage features.",
    },
    stackLabel: "Python · Scikit-Learn",
  },
};

function formatShortDate(iso: string, lang: Language): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function GitHubLabSection({ repos, githubUrl }: GitHubLabSectionProps) {
  const { lang, t } = useLanguage();
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const isInitialTopicMount = useRef(true);

  useEffect(() => {
    if (isInitialTopicMount.current) {
      isInitialTopicMount.current = false;
      return;
    }
    refreshScrollTrigger();
  }, [selectedTopic]);

  const availableTopics = Array.from(
    new Set(
      repos.flatMap((r) =>
        r.topics.filter(
          (tp) => tp !== "portfolio" && tp !== "portfolio-featured"
        )
      )
    )
  );

  // Only show topic filter bar when there are > 4 repositories so filters don't collapse 3 cards to 1
  const showTopicFilter = repos.length > 4 && availableTopics.length > 0;

  const visibleRepos =
    !showTopicFilter || selectedTopic === "all"
      ? repos
      : repos.filter((repo) => repo.topics.includes(selectedTopic));

  return (
    <section
      id="codelab"
      className="scroll-mt-28 mx-auto max-w-6xl px-4 py-16 sm:scroll-mt-32 sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Header */}
      <ScrollReveal
        variant="fade-up"
        className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-4xl">
            {t(
              "Eksperimen Komputasi & Repositori GitHub",
              "Live Repositories & Computational Notebooks"
            )}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t(
              "Tersinkronisasi otomatis dari GitHub nur-rohman2084 untuk repositori pemodelan matematika, machine learning, dan aplikasi web.",
              "Automatically synchronized from github.com/nur-rohman2084 across mathematical modeling, machine learning, and web applications."
            )}
          </p>
        </div>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="lando-trigger inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] sm:self-auto"
        >
          <span className="lando-roll">
            <span className="lando-roll-text">@nur-rohman2084</span>
          </span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </ScrollReveal>

      {/* Topic Filter Chips (Shown only when repo count > 4) */}
      {showTopicFilter && (
        <ScrollReveal variant="fade-up" delay={70} className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTopic("all")}
            aria-pressed={selectedTopic === "all"}
            className={`min-h-9 cursor-pointer rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium transition-[background-color,border-color,color] duration-150 ${
              selectedTopic === "all"
                ? "btn-aurora text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950"
            }`}
          >
            {t("Semua Repo", "All Repos")}
          </button>
          {availableTopics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              aria-pressed={selectedTopic === topic}
              className={`min-h-9 cursor-pointer rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium transition-[background-color,border-color,color] duration-150 ${
                selectedTopic === topic
                  ? "btn-aurora text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950"
              }`}
            >
              #{topic}
            </button>
          ))}
        </ScrollReveal>
      )}

      {/* Repository Bento Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleRepos.map((repo, idx) => {
          const localizedCopy = BILINGUAL_REPO_COPY[repo.name.toLowerCase()];
          const displayTitle = localizedCopy
            ? localizedCopy.title[lang]
            : repo.displayTitle;
          const displayDesc = localizedCopy
            ? localizedCopy.desc[lang]
            : repo.description;
          const displayLanguage =
            localizedCopy?.stackLabel ?? repo.primaryLanguage ?? "Code";

          const dotColor =
            (repo.primaryLanguage &&
              LANGUAGE_DOT_COLORS[repo.primaryLanguage]) ||
            "#1D4ED8";

          return (
            <ScrollReveal
              key={repo.id}
              as="article"
              variant="fade-up"
              delay={(idx % 3) * 90}
              className="glass-card glass-card-interactive flex h-full flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/[0.05] text-slate-800">
                    <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="flex items-center gap-2">
                    {repo.isFeaturedRepo && (
                      <span className="rounded-lg bg-[#eff6ff] px-2.5 py-0.5 font-mono text-xs font-medium text-[#1D4ED8]">
                        {t("Unggulan", "Featured")}
                      </span>
                    )}
                    {repo.starsCount > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-600 tabular-nums">
                        <Star className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{repo.starsCount}</span>
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 text-base font-semibold text-slate-950 sm:text-lg">
                  {displayTitle}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-500">
                  {repo.name}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {displayDesc}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-4">
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono font-medium text-slate-800">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                    <span>{displayLanguage}</span>
                  </span>
                  <span className="whitespace-nowrap font-mono text-[11px] text-slate-500 tabular-nums">
                    {t("Diperbarui", "Updated")}{" "}
                    {formatShortDate(repo.updatedAt, lang)}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lando-trigger inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <span className="lando-roll">
                      <span className="lando-roll-text">
                        {t("Kode Sumber", "Source Code")}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  {repo.homepageUrl && (
                    <a
                      href={repo.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-aurora lando-trigger inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <span className="lando-roll">
                        <span className="lando-roll-text">
                          {t("Demo Langsung", "Live App")}
                        </span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
