import { z } from "zod";

/* ============================================================================
 * Core Bilingual & Track Primitives (SCHEMA.md & PRD.md)
 * ============================================================================ */

export type Language = "id" | "en";

/**
 * Row-level CV track tags allowed inside Google Sheets `cv_track` cells.
 */
export const CvTrackTagSchema = z.enum(["all", "data", "business", "leadership"]);
export type CvTrackTag = z.infer<typeof CvTrackTagSchema>;

/**
 * The 3 selectable CV Studio tracks in `/cv-studio` (PRD.md FR-05).
 * - "all": All-Rounder
 * - "data": Data & Business Analyst
 * - "leadership": Leadership, Strategy & MT
 */
export type CvStudioTrack = "all" | "data" | "leadership";

export const PillarNameSchema = z.enum([
  "Math",
  "Storytelling",
  "Leadership",
  "Teamwork",
]);
export type PillarName = z.infer<typeof PillarNameSchema>;

export const ExperienceTypeSchema = z.enum([
  "Leadership",
  "Representation",
  "Research",
  "Committee",
]);
export type ExperienceType = z.infer<typeof ExperienceTypeSchema>;

export const PublicationCategorySchema = z.enum([
  "Research Journalism",
  "AI & Tech Advocacy",
  "Data Infographic",
  "Analytical Essay",
]);
export type PublicationCategory = z.infer<typeof PublicationCategorySchema>;

export interface BilingualText {
  id: string;
  en: string;
}

/* ============================================================================
 * Defensive Cell Parsers (SCHEMA.md Section 1 & RULES.md Section 3.2)
 * ============================================================================ */

const TRUTHY_VALUES = new Set(["true", "1", "yes", "ya", "y"]);

export function parseSheetBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value === 1;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (!normalized) return fallback;
    return TRUTHY_VALUES.has(normalized);
  }
  return fallback;
}

export function parseCommaList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => String(item).trim())
      .filter((item) => item.length > 0);
  }
  if (typeof value !== "string") return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export function parsePipeOrNewlineList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => String(item).trim())
      .filter((item) => item.length > 0);
  }
  if (typeof value !== "string") return [];
  return value
    .split(/\||\r?\n/)
    .map((line) => line.replace(/^[•\-*]\s*/, "").trim())
    .filter((line) => line.length > 0);
}

export function parseCvTracks(value: unknown): CvTrackTag[] {
  const rawItems = parseCommaList(value).map((item) => item.toLowerCase());
  const valid = rawItems.filter(
    (item): item is CvTrackTag => CvTrackTagSchema.safeParse(item).success
  );
  return valid.length > 0 ? valid : ["all"];
}

export function parseSortOrder(value: unknown, fallback = 999): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.trim());
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

export function parsePillarsList(value: unknown): PillarName[] {
  const raw = parseCommaList(value);
  const matched: PillarName[] = [];
  for (const item of raw) {
    const normalized =
      item.charAt(0).toUpperCase() + item.slice(1).toLowerCase();
    const parsed = PillarNameSchema.safeParse(normalized);
    if (parsed.success && !matched.includes(parsed.data)) {
      matched.push(parsed.data);
    }
  }
  return matched.length > 0 ? matched : ["Math"];
}

const NonEmptyTrimmedString = z.string().trim().min(1);
const OptionalTrimmedString = z
  .union([z.string(), z.undefined(), z.null()])
  .transform((val) => (typeof val === "string" ? val.trim() : ""));

/* ============================================================================
 * Tab 1: Profile Schema
 * ============================================================================ */

export const RawProfileRowSchema = z.object({
  key: NonEmptyTrimmedString,
  value_id: NonEmptyTrimmedString,
  value_en: OptionalTrimmedString,
});

export type RawProfileRow = z.infer<typeof RawProfileRowSchema>;

export interface PortfolioProfile {
  full_name: BilingualText;
  headline: BilingualText;
  role_positioning: BilingualText;
  subheadline: BilingualText;
  availability_badge: BilingualText;
  bio_short: BilingualText;
  about_title: BilingualText;
  about_narrative: BilingualText;
  cv_summary_all: BilingualText;
  cv_summary_data: BilingualText;
  cv_summary_leadership: BilingualText;
  credentials_bar: BilingualText;
  location_public: BilingualText;
  email: string;
  linkedin_url: string;
  github_url: string;
  instagram_url: string;
  education_uni: BilingualText;
  education_major: BilingualText;
  education_period: BilingualText;
  education_hs: BilingualText;
  education_hs_period: BilingualText;
  extra: Record<string, BilingualText>;
}

/* ============================================================================
 * Tab 2: Pillars_Skills Schema
 * ============================================================================ */

export const RawPillarSkillRowSchema = z
  .object({
    id: NonEmptyTrimmedString,
    pillar: z.string().trim(),
    skill_group_id: NonEmptyTrimmedString,
    skill_group_en: OptionalTrimmedString,
    skill_name: NonEmptyTrimmedString,
    proof_id: OptionalTrimmedString,
    proof_en: OptionalTrimmedString,
    show_in_cv: z.unknown(),
    cv_track: z.unknown(),
    sort_order: z.unknown(),
  })
  .transform((row, ctx) => {
    const normalizedPillar =
      row.pillar.charAt(0).toUpperCase() + row.pillar.slice(1).toLowerCase();
    const pillarCheck = PillarNameSchema.safeParse(normalizedPillar);
    if (!pillarCheck.success) {
      ctx.addIssue({
        code: "custom",
        message: `Invalid pillar: ${row.pillar}`,
        path: ["pillar"],
      });
      return z.NEVER;
    }

    return {
      id: row.id,
      pillar: pillarCheck.data,
      skillGroup: {
        id: row.skill_group_id,
        en: row.skill_group_en || row.skill_group_id,
      },
      skillName: row.skill_name,
      proof: {
        id: row.proof_id,
        en: row.proof_en || row.proof_id,
      },
      showInCv: parseSheetBoolean(row.show_in_cv, true),
      cvTracks: parseCvTracks(row.cv_track),
      sortOrder: parseSortOrder(row.sort_order),
    };
  });

export type PillarSkill = z.output<typeof RawPillarSkillRowSchema>;

/* ============================================================================
 * Tab 3: Case_Studies Schema
 * ============================================================================ */

export const RawCaseStudyRowSchema = z
  .object({
    slug: NonEmptyTrimmedString,
    title_id: NonEmptyTrimmedString,
    title_en: OptionalTrimmedString,
    pillars: NonEmptyTrimmedString,
    period: NonEmptyTrimmedString,
    my_role_id: NonEmptyTrimmedString,
    my_role_en: OptionalTrimmedString,
    problem_id: NonEmptyTrimmedString,
    problem_en: OptionalTrimmedString,
    approach_id: NonEmptyTrimmedString,
    approach_en: OptionalTrimmedString,
    insight_id: NonEmptyTrimmedString,
    insight_en: OptionalTrimmedString,
    cv_bullets_id: NonEmptyTrimmedString,
    cv_bullets_en: OptionalTrimmedString,
    tech_stack: NonEmptyTrimmedString,
    github_repo: OptionalTrimmedString,
    live_url: OptionalTrimmedString,
    doc_url: OptionalTrimmedString,
    thumbnail_url: OptionalTrimmedString,
    featured_web: z.unknown(),
    show_in_cv: z.unknown(),
    cv_track: z.unknown(),
    sort_order: z.unknown(),
  })
  .transform((row) => {
    const bulletsId = parsePipeOrNewlineList(row.cv_bullets_id);
    const bulletsEn = parsePipeOrNewlineList(row.cv_bullets_en);

    return {
      slug: row.slug,
      title: {
        id: row.title_id,
        en: row.title_en || row.title_id,
      },
      pillars: parsePillarsList(row.pillars),
      period: row.period,
      myRole: {
        id: row.my_role_id,
        en: row.my_role_en || row.my_role_id,
      },
      problem: {
        id: row.problem_id,
        en: row.problem_en || row.problem_id,
      },
      approach: {
        id: row.approach_id,
        en: row.approach_en || row.approach_id,
      },
      insight: {
        id: row.insight_id,
        en: row.insight_en || row.insight_id,
      },
      cvBullets: {
        id: bulletsId,
        en: bulletsEn.length > 0 ? bulletsEn : bulletsId,
      },
      techStack: parseCommaList(row.tech_stack),
      githubRepo: row.github_repo || null,
      liveUrl: row.live_url || null,
      docUrl: row.doc_url || null,
      thumbnailUrl: row.thumbnail_url || null,
      featuredWeb: parseSheetBoolean(row.featured_web, true),
      showInCv: parseSheetBoolean(row.show_in_cv, false),
      cvTracks: parseCvTracks(row.cv_track),
      sortOrder: parseSortOrder(row.sort_order),
    };
  });

export type CaseStudy = z.output<typeof RawCaseStudyRowSchema>;

/* ============================================================================
 * Tab 4: Experiences Schema
 * ============================================================================ */

export const RawExperienceRowSchema = z
  .object({
    id: NonEmptyTrimmedString,
    role_id: NonEmptyTrimmedString,
    role_en: OptionalTrimmedString,
    organization: NonEmptyTrimmedString,
    type: z.string().trim(),
    period_id: NonEmptyTrimmedString,
    period_en: OptionalTrimmedString,
    impact_metric: OptionalTrimmedString,
    bullets_id: NonEmptyTrimmedString,
    bullets_en: OptionalTrimmedString,
    show_in_web: z.unknown(),
    show_in_cv: z.unknown(),
    cv_track: z.unknown(),
    sort_order: z.unknown(),
  })
  .transform((row) => {
    const typeCheck = ExperienceTypeSchema.safeParse(row.type);
    const bulletsId = parsePipeOrNewlineList(row.bullets_id);
    const bulletsEn = parsePipeOrNewlineList(row.bullets_en);

    return {
      id: row.id,
      role: {
        id: row.role_id,
        en: row.role_en || row.role_id,
      },
      organization: row.organization,
      type: typeCheck.success ? typeCheck.data : ("Leadership" as ExperienceType),
      period: {
        id: row.period_id,
        en: row.period_en || row.period_id,
      },
      impactMetric: row.impact_metric || null,
      bullets: {
        id: bulletsId,
        en: bulletsEn.length > 0 ? bulletsEn : bulletsId,
      },
      showInWeb: parseSheetBoolean(row.show_in_web, true),
      showInCv: parseSheetBoolean(row.show_in_cv, false),
      cvTracks: parseCvTracks(row.cv_track),
      sortOrder: parseSortOrder(row.sort_order),
    };
  });

export type ExperienceItem = z.output<typeof RawExperienceRowSchema>;

/* ============================================================================
 * Tab 5: Stories_Publications Schema
 * ============================================================================ */

export const RawStoryPublicationRowSchema = z
  .object({
    id: NonEmptyTrimmedString,
    title_id: NonEmptyTrimmedString,
    title_en: OptionalTrimmedString,
    category: z.string().trim(),
    publisher: NonEmptyTrimmedString,
    date: NonEmptyTrimmedString,
    summary_id: NonEmptyTrimmedString,
    summary_en: OptionalTrimmedString,
    link_url: OptionalTrimmedString,
    show_in_web: z.unknown(),
    sort_order: z.unknown(),
  })
  .transform((row) => {
    const categoryCheck = PublicationCategorySchema.safeParse(row.category);

    return {
      id: row.id,
      title: {
        id: row.title_id,
        en: row.title_en || row.title_id,
      },
      category: categoryCheck.success
        ? categoryCheck.data
        : ("Research Journalism" as PublicationCategory),
      publisher: row.publisher,
      date: row.date,
      summary: {
        id: row.summary_id,
        en: row.summary_en || row.summary_id,
      },
      linkUrl: row.link_url || null,
      showInWeb: parseSheetBoolean(row.show_in_web, true),
      sortOrder: parseSortOrder(row.sort_order),
    };
  });

export type StoryPublication = z.output<typeof RawStoryPublicationRowSchema>;

/* ============================================================================
 * Tab 6: Certifications Schema
 * ============================================================================ */

export const RawCertificationRowSchema = z
  .object({
    id: NonEmptyTrimmedString,
    name_id: NonEmptyTrimmedString,
    name_en: OptionalTrimmedString,
    issuer: NonEmptyTrimmedString,
    issue_date: NonEmptyTrimmedString,
    credential_id: OptionalTrimmedString,
    credential_url: OptionalTrimmedString,
    skill_tags: NonEmptyTrimmedString,
    show_in_web: z.unknown(),
    show_in_cv: z.unknown(),
    cv_track: z.unknown(),
    sort_order: z.unknown(),
  })
  .transform((row) => ({
    id: row.id,
    name: {
      id: row.name_id,
      en: row.name_en || row.name_id,
    },
    issuer: row.issuer,
    issueDate: row.issue_date,
    credentialId: row.credential_id || null,
    credentialUrl: row.credential_url || null,
    skillTags: parseCommaList(row.skill_tags),
    showInWeb: parseSheetBoolean(row.show_in_web, true),
    showInCv: parseSheetBoolean(row.show_in_cv, false),
    cvTracks: parseCvTracks(row.cv_track),
    sortOrder: parseSortOrder(row.sort_order),
  }));

export type CertificationItem = z.output<typeof RawCertificationRowSchema>;

/* ============================================================================
 * GitHub REST API v3 Contract (SCHEMA.md Section 3)
 * ============================================================================ */

export const GitHubApiRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable().optional(),
  html_url: z.string().url(),
  homepage: z.string().nullable().optional(),
  language: z.string().nullable().optional(),
  topics: z.array(z.string()).optional().default([]),
  stargazers_count: z.number().optional().default(0),
  updated_at: z.string(),
  fork: z.boolean().optional().default(false),
  size: z.number().optional().default(0),
});

export interface GitHubLabRepo {
  id: number;
  name: string;
  displayTitle: string;
  description: string;
  htmlUrl: string;
  homepageUrl: string | null;
  primaryLanguage: string | null;
  topics: string[];
  starsCount: number;
  updatedAt: string;
  isFeaturedRepo: boolean;
}

/* ============================================================================
 * Aggregated Portfolio Data Bundle
 * ============================================================================ */

export interface DataSourceDiagnostics {
  sheets: "live" | "partial-live" | "fallback";
  github: "live-topic" | "live-enriched" | "fallback";
  liveTabsLoaded: string[];
  skippedInvalidRows: number;
  fetchedAt: string;
}

export interface PortfolioDataBundle {
  profile: PortfolioProfile;
  skills: PillarSkill[];
  caseStudies: CaseStudy[];
  experiences: ExperienceItem[];
  publications: StoryPublication[];
  certifications: CertificationItem[];
  githubRepos: GitHubLabRepo[];
  diagnostics: DataSourceDiagnostics;
}
