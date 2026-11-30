import type { Language, PillarName, PublicationCategory } from "@/types/portfolio";

const ID_TO_MONTH_INDEX: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  mei: 4,
  may: 4,
  jun: 5,
  jul: 6,
  agu: 7,
  ags: 7,
  aug: 7,
  sep: 8,
  sept: 8,
  okt: 9,
  oct: 9,
  nov: 10,
  des: 11,
  dec: 11,
};

const MONTH_NAMES_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const MONTH_NAMES_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Normalizes date or period strings (e.g. "Des 2025", "Okt 2026", "Mei 2026", "Agu 2025 – Sekarang")
 * so Indonesian and English views always display publication-grade localized month names.
 */
export function localizePeriod(raw: string, lang: Language): string {
  if (!raw) return "";

  const names = lang === "id" ? MONTH_NAMES_ID : MONTH_NAMES_EN;

  let result = raw.replace(
    /\b(Jan|Feb|Mar|Apr|Mei|May|Jun|Jul|Agu|Ags|Aug|Sep|Sept|Okt|Oct|Nov|Des|Dec)\b/gi,
    (match) => {
      const idx = ID_TO_MONTH_INDEX[match.toLowerCase()];
      return idx !== undefined ? names[idx] : match;
    }
  );

  if (lang === "id") {
    result = result.replace(/\bPresent\b/gi, "Sekarang");
  } else {
    result = result.replace(/\bSekarang\b/gi, "Present");
  }

  return result;
}

const PILLAR_LABELS: Record<PillarName, { id: string; en: string }> = {
  Math: { id: "Matematika", en: "Math" },
  Storytelling: { id: "Storytelling Data", en: "Storytelling" },
  Leadership: { id: "Kepemimpinan", en: "Leadership" },
  Teamwork: { id: "Kolaborasi Tim", en: "Teamwork" },
};

export function localizePillarName(pillar: PillarName, lang: Language): string {
  return PILLAR_LABELS[pillar]?.[lang] ?? pillar;
}

const SKILL_NAME_ID_MAP: Record<string, string> = {
  "Python (Pandas, NumPy, Scikit-Learn, SciPy)":
    "Python (Pandas, NumPy, Scikit-Learn, SciPy)",
  "Structured Query Language (SQL)": "Structured Query Language (SQL)",
  "Mathematical & Numerical Modeling (PDE, Finite Difference, Fourier)":
    "Pemodelan Matematika & Numerik (PDE, Beda Hingga, Fourier)",
  "Statistical Testing & Survey Sampling (Slovin, Wilcoxon, Kendall, Likert)":
    "Uji Statistik & Sampling Survei (Slovin, Wilcoxon, Kendall, Likert)",
  "Power BI (Star-Schema Data Modeling & DAX)":
    "Power BI (Pemodelan Data Star-Schema & DAX)",
  "Streamlit, Plotly & Matplotlib": "Streamlit, Plotly & Matplotlib",
  "Research Journalism & Policy Brief Writing":
    "Jurnalisme Riset & Penulisan Naskah Kebijakan",
  "Public Speaking, Moderation & Ethical AI Advocacy":
    "Komunikasi Publik, Moderasi & Advokasi Etika AI",
  "Strategic Roadmap, OKR & Program Design":
    "Peta Jalan Strategis, OKR & Perancangan Program",
  "Tactical Budgeting (RAB) & On-Site Risk Mitigation":
    "Manajemen Anggaran (RAB) & Mitigasi Risiko Lapangan",
  "Curriculum Architecture & Issue Framing":
    "Perancangan Kurikulum & Perumusan Isu",
  "Cross-Divisional & External Stakeholder Alignment":
    "Koordinasi Lintas Divisi & Pemangku Kepentingan Eksternal",
  "Product Requirements (PRD), Business Case & Go-To-Market":
    "Spesifikasi Produk (PRD), Studi Kasus Bisnis & Strategi Rilis",
  "Microsoft Excel, Google Workspace, LaTeX, Git/GitHub & Canva":
    "Microsoft Excel, Google Workspace, LaTeX, Git/GitHub & Canva",
};

export function localizeSkillName(skillName: string, lang: Language): string {
  if (lang === "en") return skillName;
  return SKILL_NAME_ID_MAP[skillName] ?? skillName;
}

const PUBLICATION_CATEGORY_MAP: Record<
  PublicationCategory,
  { id: string; en: string }
> = {
  "Research Journalism": {
    id: "Jurnalisme Riset",
    en: "Research Journalism",
  },
  "AI & Tech Advocacy": {
    id: "Advokasi AI & Teknologi",
    en: "AI & Tech Advocacy",
  },
  "Data Infographic": {
    id: "Infografis Data",
    en: "Data Infographic",
  },
  "Analytical Essay": {
    id: "Esai Analitis",
    en: "Analytical Essay",
  },
};

export function localizePublicationCategory(
  category: PublicationCategory,
  lang: Language
): string {
  return PUBLICATION_CATEGORY_MAP[category]?.[lang] ?? category;
}

const IMPACT_METRIC_ID_MAP: Record<string, string> = {
  "Selected Cohort '25": "Kohort Terpilih '25",
  "Head of Division": "Kepala Divisi (HoD)",
  "n=157 Campus Survey": "Survei Kampus n=157",
  "90% Satisfaction · 70+ Attendees": "90% Kepuasan · 70+ Peserta",
  "20+ Cross-Div Team · 100+ Applicants": "20+ Tim Lintas Divisi · 100+ Pendaftar",
  "Curriculum & Trend Research": "Riset Kurikulum & Tren Karier",
  "100+ Entries Audited": "100+ Karya Terverifikasi",
  "90% Satisfaction · 50+ Staff": "90% Kepuasan · 50+ Pengurus",
  "100+ Infographics Verified": "100+ Infografis Tervalidasi",
  "Cross-Association Synergy": "Sinergi Lintas Himpunan",
  "Organizational Diagnostics": "Diagnostik Tata Kelola",
  "QC & Team Engagement": "Kontrol Mutu & Keterikatan Tim",
};

export function localizeImpactMetric(
  metric: string | null,
  lang: Language
): string | null {
  if (!metric) return null;
  if (lang === "en") return metric;
  return IMPACT_METRIC_ID_MAP[metric] ?? metric;
}

const SKILL_TAG_ID_MAP: Record<string, string> = {
  "Relational Database": "Basis Data Relasional",
  "Data Querying": "Kueri Data",
  "Exploratory Data Analysis": "Analisis Data Eksploratif",
  "Statistical Analysis": "Analisis Statistik",
  "AI Ethics": "Etika AI",
  "Gemini AI Prompting": "Rekayasa Prompt Gemini AI",
  "Tech Advocacy": "Advokasi Teknologi",
  "Public Speaking": "Komunikasi Publik",
  "Strategic Leadership": "Kepemimpinan Strategis",
  Sociopreneurship: "Sosiopreneurship",
  "Project Management": "Manajemen Proyek",
  "Cross-Functional Collaboration": "Kolaborasi Lintas Fungsi",
};

export function localizeSkillTag(tag: string, lang: Language): string {
  if (lang === "en") return tag;
  return SKILL_TAG_ID_MAP[tag] ?? tag;
}
