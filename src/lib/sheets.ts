import { type z } from "zod";
import {
  buildPortfolioProfile,
  FALLBACK_CASE_STUDIES,
  FALLBACK_CERTIFICATIONS,
  FALLBACK_EXPERIENCES,
  FALLBACK_PROFILE,
  FALLBACK_PUBLICATIONS,
  FALLBACK_SKILLS,
} from "@/data/fallback-seed";
import {
  fetchGitHubPortfolioRepos,
  PORTFOLIO_CACHE_TAG,
  PORTFOLIO_REVALIDATE_SECONDS,
} from "@/lib/github";
import {
  type CaseStudy,
  type CertificationItem,
  type ExperienceItem,
  type PillarSkill,
  type PortfolioDataBundle,
  type PortfolioProfile,
  RawCaseStudyRowSchema,
  RawCertificationRowSchema,
  RawExperienceRowSchema,
  RawPillarSkillRowSchema,
  RawProfileRowSchema,
  RawStoryPublicationRowSchema,
  type StoryPublication,
} from "@/types/portfolio";

export const SHEET_TABS = {
  profile: "Profile",
  skills: "Pillars_Skills",
  caseStudies: "Case_Studies",
  experiences: "Experiences",
  publications: "Stories_Publications",
  certifications: "Certifications",
} as const;

const PLACEHOLDER_IDS = new Set([
  "",
  "isi_id_spreadsheet_6_tab",
  "your_google_sheets_id",
]);

/**
 * RFC-4180 compliant CSV parser supporting quoted commas, escaped quotes (`""`),
 * and multiline cells (`Alt + Enter` inside Google Sheets).
 */
export function parseCsvRecords(csvText: string): Record<string, string>[] {
  const cleanText = csvText.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let inQuotes = false;

  for (let i = 0; i < cleanText.length; i += 1) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentField += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentField += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      currentRow.push(currentField);
      currentField = "";
    } else if (char === "\r" && nextChar === "\n") {
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = "";
      i += 1;
    } else if (char === "\n" || char === "\r") {
      currentRow.push(currentField);
      rows.push(currentRow);
      currentRow = [];
      currentField = "";
    } else {
      currentField += char;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((header) => header.trim().toLowerCase());
  const records: Record<string, string>[] = [];

  for (let r = 1; r < rows.length; r += 1) {
    const row = rows[r];
    const isCompletelyBlank = row.every((cell) => cell.trim() === "");
    if (isCompletelyBlank) continue;

    const record: Record<string, string> = {};
    for (let c = 0; c < headers.length; c += 1) {
      const key = headers[c];
      if (!key) continue;
      record[key] = row[c] ?? "";
    }
    records.push(record);
  }

  return records;
}

interface ParsedTabResult<T> {
  items: T[];
  isLive: boolean;
  skippedRows: number;
}

async function fetchRawSheetCsv(
  sheetsId: string,
  tabName: string,
  forceFresh = false
): Promise<string | null> {
  const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(
    sheetsId
  )}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;

  try {
    const response = await fetch(
      url,
      forceFresh
        ? { cache: "no-store" }
        : {
            next: {
              revalidate: PORTFOLIO_REVALIDATE_SECONDS,
              tags: [PORTFOLIO_CACHE_TAG],
            },
          }
    );

    if (!response.ok) return null;

    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    const text = await response.text();
    const trimmed = text.trimStart();

    // Reject HTML login pages when the spreadsheet is still private/unpublished
    if (
      contentType.includes("text/html") ||
      trimmed.startsWith("<!DOCTYPE") ||
      trimmed.startsWith("<html")
    ) {
      return null;
    }

    return text;
  } catch {
    return null;
  }
}

/**
 * Validates each CSV record independently via Zod (`safeParse`).
 * Half-typed or malformed rows are safely skipped without crashing the site
 * (ARCHITECTURE.md Section 3.1 & RULES.md Section 3.2).
 */
export function parseTabRowsGracefully<T>(
  records: Record<string, string>[],
  schema: z.ZodType<T>
): { items: T[]; skippedRows: number } {
  const items: T[] = [];
  let skippedRows = 0;

  for (const record of records) {
    const parsed = schema.safeParse(record);
    if (parsed.success) {
      items.push(parsed.data);
    } else {
      skippedRows += 1;
    }
  }

  return { items, skippedRows };
}

async function loadValidatedTab<T>(
  sheetsId: string,
  tabName: string,
  schema: z.ZodType<T>,
  forceFresh = false
): Promise<ParsedTabResult<T>> {
  const csv = await fetchRawSheetCsv(sheetsId, tabName, forceFresh);
  if (!csv) {
    return { items: [], isLive: false, skippedRows: 0 };
  }

  const records = parseCsvRecords(csv);
  if (records.length === 0) {
    return { items: [], isLive: false, skippedRows: 0 };
  }

  const { items, skippedRows } = parseTabRowsGracefully(records, schema);
  if (items.length === 0) {
    return { items: [], isLive: false, skippedRows };
  }

  return { items, isLive: true, skippedRows };
}

export interface SheetsIngestionResult {
  profile: PortfolioProfile;
  skills: PillarSkill[];
  caseStudies: CaseStudy[];
  experiences: ExperienceItem[];
  publications: StoryPublication[];
  certifications: CertificationItem[];
  sheetsStatus: "live" | "partial-live" | "fallback";
  liveTabsLoaded: string[];
  skippedInvalidRows: number;
}

/**
 * Fetches and validates all 6 tabs of `Rohman_Portfolio_CMS_Database` concurrently.
 * Automatically falls back to `fallback-seed.ts` per tab if `GOOGLE_SHEETS_ID` is unset,
 * unpublished, or temporarily unreachable.
 */
export async function fetchPortfolioSheetsData(options?: {
  forceFresh?: boolean;
}): Promise<SheetsIngestionResult> {
  const sheetsId = (process.env.GOOGLE_SHEETS_ID || "").trim();
  const forceFresh = Boolean(options?.forceFresh);

  if (PLACEHOLDER_IDS.has(sheetsId)) {
    return {
      profile: FALLBACK_PROFILE,
      skills: FALLBACK_SKILLS,
      caseStudies: FALLBACK_CASE_STUDIES,
      experiences: FALLBACK_EXPERIENCES,
      publications: FALLBACK_PUBLICATIONS,
      certifications: FALLBACK_CERTIFICATIONS,
      sheetsStatus: "fallback",
      liveTabsLoaded: [],
      skippedInvalidRows: 0,
    };
  }

  const [
    profileRes,
    skillsRes,
    caseStudiesRes,
    experiencesRes,
    publicationsRes,
    certificationsRes,
  ] = await Promise.all([
    loadValidatedTab(
      sheetsId,
      SHEET_TABS.profile,
      RawProfileRowSchema,
      forceFresh
    ),
    loadValidatedTab(
      sheetsId,
      SHEET_TABS.skills,
      RawPillarSkillRowSchema,
      forceFresh
    ),
    loadValidatedTab(
      sheetsId,
      SHEET_TABS.caseStudies,
      RawCaseStudyRowSchema,
      forceFresh
    ),
    loadValidatedTab(
      sheetsId,
      SHEET_TABS.experiences,
      RawExperienceRowSchema,
      forceFresh
    ),
    loadValidatedTab(
      sheetsId,
      SHEET_TABS.publications,
      RawStoryPublicationRowSchema,
      forceFresh
    ),
    loadValidatedTab(
      sheetsId,
      SHEET_TABS.certifications,
      RawCertificationRowSchema,
      forceFresh
    ),
  ]);

  const liveTabsLoaded: string[] = [];
  if (profileRes.isLive) liveTabsLoaded.push(SHEET_TABS.profile);
  if (skillsRes.isLive) liveTabsLoaded.push(SHEET_TABS.skills);
  if (caseStudiesRes.isLive) liveTabsLoaded.push(SHEET_TABS.caseStudies);
  if (experiencesRes.isLive) liveTabsLoaded.push(SHEET_TABS.experiences);
  if (publicationsRes.isLive) liveTabsLoaded.push(SHEET_TABS.publications);
  if (certificationsRes.isLive) liveTabsLoaded.push(SHEET_TABS.certifications);

  const skippedInvalidRows =
    profileRes.skippedRows +
    skillsRes.skippedRows +
    caseStudiesRes.skippedRows +
    experiencesRes.skippedRows +
    publicationsRes.skippedRows +
    certificationsRes.skippedRows;

  const sheetsStatus: "live" | "partial-live" | "fallback" =
    liveTabsLoaded.length === 6
      ? "live"
      : liveTabsLoaded.length > 0
      ? "partial-live"
      : "fallback";

  return {
    profile: profileRes.isLive
      ? buildPortfolioProfile(profileRes.items)
      : FALLBACK_PROFILE,
    skills: skillsRes.isLive
      ? [...skillsRes.items].sort((a, b) => a.sortOrder - b.sortOrder)
      : FALLBACK_SKILLS,
    caseStudies: caseStudiesRes.isLive
      ? [...caseStudiesRes.items].sort((a, b) => a.sortOrder - b.sortOrder)
      : FALLBACK_CASE_STUDIES,
    experiences: experiencesRes.isLive
      ? [...experiencesRes.items].sort((a, b) => a.sortOrder - b.sortOrder)
      : FALLBACK_EXPERIENCES,
    publications: publicationsRes.isLive
      ? [...publicationsRes.items].sort((a, b) => a.sortOrder - b.sortOrder)
      : FALLBACK_PUBLICATIONS,
    certifications: certificationsRes.isLive
      ? [...certificationsRes.items].sort((a, b) => a.sortOrder - b.sortOrder)
      : FALLBACK_CERTIFICATIONS,
    sheetsStatus,
    liveTabsLoaded,
    skippedInvalidRows,
  };
}

/**
 * Unified server-side data aggregator combining Google Sheets (6 Tabs)
 * and GitHub REST API (`nur-rohman2084`) with ISR 30m caching & fallback seed.
 */
export async function getPortfolioData(options?: {
  forceFresh?: boolean;
}): Promise<PortfolioDataBundle> {
  const [sheetsData, githubData] = await Promise.all([
    fetchPortfolioSheetsData(options),
    fetchGitHubPortfolioRepos(options),
  ]);

  return {
    profile: sheetsData.profile,
    skills: sheetsData.skills,
    caseStudies: sheetsData.caseStudies,
    experiences: sheetsData.experiences,
    publications: sheetsData.publications,
    certifications: sheetsData.certifications,
    githubRepos: githubData.repos,
    diagnostics: {
      sheets: sheetsData.sheetsStatus,
      github: githubData.source,
      liveTabsLoaded: sheetsData.liveTabsLoaded,
      skippedInvalidRows: sheetsData.skippedInvalidRows,
      fetchedAt: new Date().toISOString(),
    },
  };
}
