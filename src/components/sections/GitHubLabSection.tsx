"use client";

import { ArrowUpRight, ExternalLink, FolderGit2, Star } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { GitHubLabRepo } from "@/types/portfolio";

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

function formatShortDate(iso: string, lang: "id" | "en"): string {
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

  // Collect distinct meaningful topics (excluding generic 'portfolio' / 'portfolio-featured')
  const availableTopics = Array.from(
    new Set(
      repos.flatMap((r) =>
        r.topics.filter(
          (tp) => tp !== "portfolio" && tp !== "portfolio-featured"
        )
      )
    )
  );

  const visibleRepos =
    selectedTopic === "all"
      ? repos
      : repos.filter((repo) => repo.topics.includes(selectedTopic));

  return (
    <section
      id="codelab"
      className="scroll-mt-28 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600">
            {t("LABORATORIUM KODE TERBUKA", "OPEN CODE & DATA LAB")}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
            {t(
              "Eksperimen Komputasi & Repositori GitHub Otomatis",
              "Live Repositories & Computational Notebooks"
            )}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t(
              "Tersinkronisasi otomatis dari akun GitHub nur-rohman2084 untuk repositori pemodelan matematika, machine learning, dan aplikasi web.",
              "Automatically synchronized from github.com/nur-rohman2084 across mathematical modeling, machine learning, and web applications."
            )}
          </p>
        </div>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-indigo-100 bg-white/85 px-4 py-2 text-xs font-medium text-slate-800 shadow-2xs transition-colors hover:bg-white hover:text-indigo-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:self-auto"
        >
          <span>@nur-rohman2084</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Topic Filter Chips */}
      {availableTopics.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTopic("all")}
            aria-pressed={selectedTopic === "all"}
            className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
              selectedTopic === "all"
                ? "btn-aurora text-white"
                : "border border-indigo-100 bg-white/80 text-slate-600 hover:bg-white hover:text-slate-900"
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
              className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                selectedTopic === topic
                  ? "btn-aurora text-white"
                  : "border border-indigo-100 bg-white/80 text-slate-600 hover:bg-white hover:text-slate-900"
              }`}
            >
              #{topic}
            </button>
          ))}
        </div>
      )}

      {/* Repository Glass Cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleRepos.map((repo) => {
          const dotColor =
            (repo.primaryLanguage &&
              LANGUAGE_DOT_COLORS[repo.primaryLanguage]) ||
            "#6366F1";

          return (
            <article
              key={repo.id}
              className="glass-card glass-card-interactive flex h-full flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900/5 text-slate-800">
                    <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="flex items-center gap-2">
                    {repo.isFeaturedRepo && (
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600">
                        Featured
                      </span>
                    )}
                    {repo.starsCount > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500">
                        <Star className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{repo.starsCount}</span>
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900 sm:text-lg">
                  {repo.displayTitle}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  {repo.name}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {repo.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200/75 pt-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-mono font-medium text-slate-700">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                    <span>{repo.primaryLanguage ?? "Code"}</span>
                  </span>
                  <span className="font-mono text-[11px]">
                    {t("Diperbarui", "Updated")}{" "}
                    {formatShortDate(repo.updatedAt, lang)}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center gap-2">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <span>{t("Kode Sumber", "Source Code")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  {repo.homepageUrl && (
                    <a
                      href={repo.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0B0F19] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      <span>{t("Demo Langsung", "Live App")}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
