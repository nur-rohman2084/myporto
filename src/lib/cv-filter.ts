import type {
  BilingualText,
  CaseStudy,
  CertificationItem,
  CvStudioTrack,
  CvTrackTag,
  ExperienceItem,
  Language,
  PillarSkill,
  PortfolioDataBundle,
} from "@/types/portfolio";

/* ============================================================================
 * 1-Page A4 ATS CV Track Filtering & Prioritization Engine (`src/lib/cv-filter.ts`)
 * Enforces RULES.md Section 4.2:
 * - Strictly capped item & bullet counts so output always fits 1 A4 page
 * - Tailors Summary, Role Positioning, Experiences, Case Studies, Skills & Certs
 *   for each of the 3 selectable tracks:
 *     1. "all"        -> All-Rounder
 *     2. "data"       -> Data & Business Analyst
 *     3. "leadership" -> Leadership, Strategy & MT
 * ============================================================================ */

export interface CvSkillCategoryLine {
  category: BilingualText;
  items: string[];
}

export interface TailoredCvDocumentData {
  track: CvStudioTrack;
  trackLabel: BilingualText;
  pdfSlug: string;
  rolePositioning: BilingualText;
  summary: BilingualText;
  experiences: ExperienceItem[];
  caseStudies: CaseStudy[];
  skillCategories: CvSkillCategoryLine[];
  certifications: CertificationItem[];
}

const MAX_CV_EXPERIENCES = 4;
const MAX_CV_PROJECTS = 3;
const MAX_CV_CERTIFICATIONS = 4;

const TRACK_META: Record<
  CvStudioTrack,
  {
    label: BilingualText;
    pdfSlug: string;
    rolePositioning: BilingualText;
    preferredTags: CvTrackTag[];
  }
> = {
  all: {
    label: {
      id: "All-Rounder (Seimbang 4 Pilar)",
      en: "All-Rounder (Balanced 4 Pillars)",
    },
    pdfSlug: "All_Rounder",
    rolePositioning: {
      id: "Mahasiswa Matematika UNS | Analitik Data & Bisnis | Kepemimpinan Kolaboratif",
      en: "Mathematics Undergraduate | Data & Business Analytics | Collaborative Leadership",
    },
    preferredTags: ["all", "data", "business", "leadership"],
  },
  data: {
    label: {
      id: "Data & Business Analyst",
      en: "Data & Business Analyst",
    },
    pdfSlug: "Data_Business_Analyst",
    rolePositioning: {
      id: "Data & Business Analytics | Pemodelan Kuantitatif | Interactive Business Intelligence",
      en: "Data & Business Analytics | Quantitative Modeling | Interactive Business Intelligence",
    },
    preferredTags: ["data", "business", "all"],
  },
  leadership: {
    label: {
      id: "Leadership, Strategy & MT",
      en: "Leadership, Strategy & MT",
    },
    pdfSlug: "Leadership_Strategy_MT",
    rolePositioning: {
      id: "Kepemimpinan Proyek & Strategi | Riset Bisnis & Kebijakan | Manajemen Pemangku Kepentingan",
      en: "Project & Event Leadership | Product & Business Strategy | Stakeholder Management",
    },
    preferredTags: ["leadership", "business", "all"],
  },
};

function matchesStudioTrack(
  itemTracks: CvTrackTag[],
  studioTrack: CvStudioTrack
): boolean {
  if (studioTrack === "all") {
    return true;
  }
  if (studioTrack === "data") {
    return (
      itemTracks.includes("data") ||
      itemTracks.includes("business") ||
      itemTracks.includes("all")
    );
  }
  return (
    itemTracks.includes("leadership") ||
    itemTracks.includes("business") ||
    itemTracks.includes("all")
  );
}

/**
 * Computes a priority score (lower = higher priority on the 1-page CV)
 * so track-specific items float above generic items while preserving `sortOrder`.
 */
function computeExperienceTrackRank(
  exp: ExperienceItem,
  studioTrack: CvStudioTrack
): number {
  if (studioTrack === "all") {
    const isCoreAll = exp.cvTracks.includes("all") ? 0 : 100;
    return isCoreAll + exp.sortOrder;
  }

  if (studioTrack === "data") {
    // Highlight quantitative survey (LPM Riset), GSA prompt/analytics, Novo KPI, & 100+ audit
    if (exp.id === "exp-lpm-riset") return 1;
    if (exp.id === "exp-gsa") return 2;
    if (exp.id === "exp-novo") return 3;
    if (exp.cvTracks.includes("data")) return 10 + exp.sortOrder;
    return 30 + exp.sortOrder;
  }

  // studioTrack === "leadership"
  if (exp.id === "exp-novo") return 1;
  if (exp.id === "exp-gsa") return 2;
  if (exp.id === "exp-fls") return 3;
  if (exp.cvTracks.includes("leadership")) return 10 + exp.sortOrder;
  return 30 + exp.sortOrder;
}

function computeCaseStudyTrackRank(
  study: CaseStudy,
  studioTrack: CvStudioTrack
): number {
  if (studioTrack === "all") {
    // Balanced showcase: BI (VISBI) + ML/Streamlit (IPM) + Product/Business Case (Saku Sehat) or Real Analysis ML
    if (study.slug === "visbi-marketing-bi") return 1;
    if (study.slug === "ipm-clustering-streamlit") return 2;
    if (study.slug === "saku-sehat-gojek-case") return 3;
    return 10 + study.sortOrder;
  }

  if (studioTrack === "data") {
    if (study.slug === "visbi-marketing-bi") return 1;
    if (study.slug === "ipm-clustering-streamlit") return 2;
    if (study.slug === "sensor-nonlinear-real-analysis") return 3;
    if (study.cvTracks.includes("data")) return 5 + study.sortOrder;
    return 20 + study.sortOrder;
  }

  // studioTrack === "leadership"
  if (study.slug === "saku-sehat-gojek-case") return 1;
  if (study.slug === "visbi-marketing-bi") return 2;
  if (study.slug === "ipm-clustering-streamlit") return 3;
  if (study.cvTracks.includes("leadership") || study.cvTracks.includes("business")) {
    return 5 + study.sortOrder;
  }
  return 20 + study.sortOrder;
}

function groupSkillsForAts(
  skills: PillarSkill[],
  studioTrack: CvStudioTrack
): CvSkillCategoryLine[] {
  const eligible = skills
    .filter((s) => s.showInCv && matchesStudioTrack(s.cvTracks, studioTrack))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const mathAndData = eligible
    .filter((s) => s.pillar === "Math")
    .map((s) => s.skillName);

  const storytelling = eligible
    .filter((s) => s.pillar === "Storytelling")
    .map((s) => s.skillName);

  const leadershipAndTeamwork = eligible
    .filter((s) => s.pillar === "Leadership" || s.pillar === "Teamwork")
    .map((s) => s.skillName);

  const categories: CvSkillCategoryLine[] = [
    {
      category: {
        id: "Analitik, Pemodelan & BI",
        en: "Analytics, Modeling & BI",
      },
      items: mathAndData,
    },
    {
      category: {
        id: "Komunikasi Data & Riset",
        en: "Data Storytelling & Research",
      },
      items: storytelling,
    },
    {
      category: {
        id: "Kepemimpinan, Strategi & Alat Kerja",
        en: "Leadership, Strategy & Tooling",
      },
      items: leadershipAndTeamwork,
    },
  ].filter((line) => line.items.length > 0);

  if (studioTrack === "leadership") {
    // Put Leadership & Strategy line right at the top for Management Trainee / Leadership recruiters
    const [analytics, comms, lead] = categories;
    return [lead, comms, analytics].filter(
      (item): item is CvSkillCategoryLine => Boolean(item)
    );
  }

  return categories;
}

export function buildTailoredCvData(
  bundle: PortfolioDataBundle,
  track: CvStudioTrack
): TailoredCvDocumentData {
  const meta = TRACK_META[track];

  const summary =
    track === "data"
      ? bundle.profile.cv_summary_data
      : track === "leadership"
        ? bundle.profile.cv_summary_leadership
        : bundle.profile.cv_summary_all;

  const experiences = bundle.experiences
    .filter((exp) => exp.showInCv && matchesStudioTrack(exp.cvTracks, track))
    .sort(
      (a, b) =>
        computeExperienceTrackRank(a, track) -
        computeExperienceTrackRank(b, track)
    )
    .slice(0, MAX_CV_EXPERIENCES);

  const caseStudies = bundle.caseStudies
    .filter((cs) => cs.showInCv && matchesStudioTrack(cs.cvTracks, track))
    .sort(
      (a, b) =>
        computeCaseStudyTrackRank(a, track) -
        computeCaseStudyTrackRank(b, track)
    )
    .slice(0, MAX_CV_PROJECTS);

  const certifications = bundle.certifications
    .filter((cert) => cert.showInCv && matchesStudioTrack(cert.cvTracks, track))
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, MAX_CV_CERTIFICATIONS);

  const skillCategories = groupSkillsForAts(bundle.skills, track);

  return {
    track,
    trackLabel: meta.label,
    pdfSlug: meta.pdfSlug,
    rolePositioning: meta.rolePositioning,
    summary,
    experiences,
    caseStudies,
    skillCategories,
    certifications,
  };
}

export function buildCvPdfFilename(
  fullName: string,
  track: CvStudioTrack,
  lang: Language
): string {
  const safeName = fullName
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  const slug = TRACK_META[track].pdfSlug;
  return `CV_${safeName}_${slug}_${lang.toUpperCase()}`;
}
