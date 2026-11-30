import { FALLBACK_GITHUB_REPOS } from "@/data/fallback-seed";
import {
  GitHubApiRepoSchema,
  type GitHubLabRepo,
} from "@/types/portfolio";

export const PORTFOLIO_REVALIDATE_SECONDS = 1800; // 30 minutes ISR
export const PORTFOLIO_CACHE_TAG = "portfolio-data";

const ACRONYM_MAP: Record<string, string> = {
  rda: "RDA",
  ipm: "IPM",
  hdi: "HDI",
  bi: "BI",
  ml: "ML",
  ai: "AI",
  pde: "PDE",
  uns: "UNS",
  tbp: "TBP",
  api: "API",
  sql: "SQL",
  prd: "PRD",
};

/**
 * Formats a kebab-case or snake_case GitHub repository name into clean Title Case
 * while preserving analytical/technical acronyms.
 */
export function formatRepoDisplayTitle(repoName: string): string {
  return repoName
    .replace(/[-_]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYM_MAP[lower]) return ACRONYM_MAP[lower];
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export interface GitHubFetchResult {
  repos: GitHubLabRepo[];
  source: "live-topic" | "live-enriched" | "fallback";
}

/**
 * Fetches public repositories from GitHub REST API v3 for `nur-rohman2084`,
 * filtering non-fork, non-empty (`size > 0`) repositories carrying topic `portfolio`
 * with 30-minute ISR caching and zero-downtime fallback resilience.
 */
export async function fetchGitHubPortfolioRepos(options?: {
  forceFresh?: boolean;
}): Promise<GitHubFetchResult> {
  const username = (process.env.GITHUB_USERNAME || "nur-rohman2084").trim();
  const token = (process.env.GITHUB_TOKEN || "").trim();

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "rohman-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const endpoint = `https://api.github.com/users/${encodeURIComponent(
    username
  )}/repos?per_page=100&sort=updated`;

  try {
    const response = await fetch(
      endpoint,
      options?.forceFresh
        ? { headers, cache: "no-store" }
        : {
            headers,
            next: {
              revalidate: PORTFOLIO_REVALIDATE_SECONDS,
              tags: [PORTFOLIO_CACHE_TAG],
            },
          }
    );

    if (!response.ok) {
      return { repos: FALLBACK_GITHUB_REPOS, source: "fallback" };
    }

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      return { repos: FALLBACK_GITHUB_REPOS, source: "fallback" };
    }

    const fallbackLookup = new Map(
      FALLBACK_GITHUB_REPOS.map((repo) => [repo.name.toLowerCase(), repo])
    );

    const validNonEmptyRepos = payload
      .map((item) => GitHubApiRepoSchema.safeParse(item))
      .filter((parsed) => parsed.success)
      .map((parsed) => parsed.data)
      .filter(
        (repo) =>
          !repo.fork &&
          repo.size > 0 &&
          repo.name.toLowerCase() !== "myporto" &&
          repo.name.toLowerCase() !== "rohman-portfolio"
      );

    // Primary contract (SCHEMA.md Section 3): repos tagged with GitHub topic "portfolio"
    const topicFiltered = validNonEmptyRepos.filter((repo) =>
      repo.topics.map((t) => t.toLowerCase()).includes("portfolio")
    );

    if (topicFiltered.length > 0) {
      const mapped: GitHubLabRepo[] = topicFiltered
        .map((repo) => {
          const fallbackMeta = fallbackLookup.get(repo.name.toLowerCase());
          const normalizedTopics = repo.topics.map((t) => t.toLowerCase());
          const cleanHomepage = repo.homepage?.trim() || null;

          return {
            id: repo.id,
            name: repo.name,
            displayTitle:
              fallbackMeta?.displayTitle ?? formatRepoDisplayTitle(repo.name),
            description:
              repo.description?.trim() ||
              fallbackMeta?.description ||
              "Analytical & computational code repository by Mohamad Nur Rohman.",
            htmlUrl: repo.html_url,
            homepageUrl: cleanHomepage,
            primaryLanguage:
              repo.language || fallbackMeta?.primaryLanguage || null,
            topics: repo.topics,
            starsCount: repo.stargazers_count,
            updatedAt: repo.updated_at,
            isFeaturedRepo: normalizedTopics.includes("portfolio-featured"),
          };
        })
        .sort((a, b) => {
          if (a.isFeaturedRepo !== b.isFeaturedRepo) {
            return a.isFeaturedRepo ? -1 : 1;
          }
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        });

      return { repos: mapped, source: "live-topic" };
    }

    // Pre-Phase 6 resilience: if live account responds cleanly before `portfolio` topics
    // are attached on GitHub, enrich real non-empty repos (`size > 0`) with curated metadata.
    if (validNonEmptyRepos.length > 0) {
      const enriched: GitHubLabRepo[] = validNonEmptyRepos
        .map((repo) => {
          const fallbackMeta = fallbackLookup.get(repo.name.toLowerCase());
          const cleanHomepage =
            repo.homepage?.trim() || fallbackMeta?.homepageUrl || null;

          return {
            id: repo.id,
            name: repo.name,
            displayTitle:
              fallbackMeta?.displayTitle ?? formatRepoDisplayTitle(repo.name),
            description:
              repo.description?.trim() ||
              fallbackMeta?.description ||
              "Analytical & computational code repository by Mohamad Nur Rohman.",
            htmlUrl: repo.html_url,
            homepageUrl: cleanHomepage,
            primaryLanguage:
              repo.language || fallbackMeta?.primaryLanguage || null,
            topics:
              repo.topics.length > 0
                ? repo.topics
                : fallbackMeta?.topics ?? ["portfolio"],
            starsCount: repo.stargazers_count,
            updatedAt: repo.updated_at,
            isFeaturedRepo: fallbackMeta?.isFeaturedRepo ?? false,
          };
        })
        .sort((a, b) => {
          if (a.isFeaturedRepo !== b.isFeaturedRepo) {
            return a.isFeaturedRepo ? -1 : 1;
          }
          return (
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
          );
        });

      return { repos: enriched, source: "live-enriched" };
    }

    return { repos: FALLBACK_GITHUB_REPOS, source: "fallback" };
  } catch {
    return { repos: FALLBACK_GITHUB_REPOS, source: "fallback" };
  }
}
