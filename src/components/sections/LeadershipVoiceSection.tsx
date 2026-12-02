"use client";

import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpenText,
  Briefcase,
  ChevronDown,
  ChevronUp,
  FileText,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import {
  localizeImpactMetric,
  localizePeriod,
  localizePublicationCategory,
  localizeSkillTag,
} from "@/lib/i18n-format";
import { refreshScrollTrigger } from "@/lib/motion";
import type {
  CertificationItem,
  ExperienceItem,
  PublicationCategory,
  StoryPublication,
} from "@/types/portfolio";

interface LeadershipVoiceSectionProps {
  experiences: ExperienceItem[];
  publications: StoryPublication[];
  certifications: CertificationItem[];
}

const CATEGORY_BADGE_STYLE: Record<PublicationCategory, string> = {
  "Research Journalism": "bg-blue-50 text-blue-800 border-blue-200/80",
  "AI & Tech Advocacy": "bg-teal-50 text-teal-800 border-teal-200/80",
  "Data Infographic": "bg-amber-50 text-amber-800 border-amber-200/80",
  "Analytical Essay": "bg-cyan-50 text-cyan-800 border-cyan-200/80",
};

const INITIAL_VISIBLE_ROLES = 4;

export function LeadershipVoiceSection({
  experiences,
  publications,
  certifications,
}: LeadershipVoiceSectionProps) {
  const { lang, pick, pickList, t } = useLanguage();
  const [showAllRoles, setShowAllRoles] = useState(false);
  const isInitialExpandMount = useRef(true);

  useEffect(() => {
    if (isInitialExpandMount.current) {
      isInitialExpandMount.current = false;
      return;
    }
    refreshScrollTrigger();
  }, [showAllRoles]);

  const webExperiences = experiences.filter((item) => item.showInWeb);
  const visibleExperiences = showAllRoles
    ? webExperiences
    : webExperiences.slice(0, INITIAL_VISIBLE_ROLES);
  const hiddenRolesCount = Math.max(
    0,
    webExperiences.length - INITIAL_VISIBLE_ROLES
  );

  const webPublications = publications.filter((item) => item.showInWeb);
  const webCertifications = certifications.filter((item) => item.showInWeb);

  return (
    <section
      id="leadership"
      className="aurora-band scroll-mt-28 border-y border-white/75 py-14 sm:scroll-mt-32 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal variant="fade-up" className="max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
            {t(
              "Rekam Jejak Kepemimpinan, Jurnalisme Riset & Sertifikasi",
              "Leadership Track Record, Public Storytelling & Verified Licenses"
            )}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t(
              "Bukti nyata eksekusi lintas organisasi, komunikasi publik berbasis riset primer, serta lisensi kompetensi terverifikasi.",
              "Concrete evidence of cross-functional leadership, primary-source public communication, and verified technical competencies."
            )}
          </p>
        </ScrollReveal>

        {/* 2-Column Bento Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column (7/12): Leadership & Collaboration Timeline */}
          <div className="lg:col-span-7">
            <ScrollReveal
              variant="fade-up"
              className="mb-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-white shadow-2xs">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-slate-950 sm:text-lg">
                  {t(
                    "Kepemimpinan & Kolaborasi Utama",
                    "Selected Leadership & Impact"
                  )}
                </h3>
              </div>
              <span className="font-mono text-xs font-medium text-slate-600">
                {webExperiences.length} {t("Peran Inti", "Key Roles")}
              </span>
            </ScrollReveal>

            <div className="space-y-4">
              {visibleExperiences.map((exp, idx) => {
                const bullets = pickList(exp.bullets);
                const localizedMetric = localizeImpactMetric(
                  exp.impactMetric,
                  lang
                );
                return (
                  <ScrollReveal
                    key={exp.id}
                    as="article"
                    variant="fade-up"
                    delay={(idx % 4) * 75}
                    className="glass-card rounded-3xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-semibold text-slate-950 sm:text-lg">
                          {pick(exp.role)}
                        </h4>
                        <p className="text-xs font-semibold text-blue-800 sm:text-sm">
                          {exp.organization}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {localizedMetric && (
                          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-800">
                            {localizedMetric}
                          </span>
                        )}
                        <span className="font-mono text-xs font-medium text-slate-600">
                          {localizePeriod(pick(exp.period), lang)}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-3.5 space-y-2 border-t border-slate-200/75 pt-3.5">
                      {bullets.slice(0, 2).map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </ScrollReveal>
                );
              })}
            </div>

            {hiddenRolesCount > 0 && (
              <ScrollReveal variant="fade-up" delay={100}>
                <button
                  type="button"
                  onClick={() => setShowAllRoles((prev) => !prev)}
                  aria-expanded={showAllRoles}
                  className="mt-4 inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-white hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  {showAllRoles ? (
                    <>
                      <span>
                        {t("Ringkas daftar peran", "Show top 4 core roles")}
                      </span>
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>
                        {t(
                          `Tampilkan ${hiddenRolesCount} peran kepemimpinan lainnya`,
                          `View ${hiddenRolesCount} more leadership roles`
                        )}
                      </span>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </ScrollReveal>
            )}
          </div>

          {/* Right Column (5/12): Stories/Publications + Verified Certifications */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            {/* Right Top: Stories & Publications (Clean Editorial List Container) */}
            <ScrollReveal variant="fade-up" delay={100}>
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <BookOpenText className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-slate-950 sm:text-lg">
                  {t("Riset, Cerita Data & Advokasi AI", "Stories & Public Voice")}
                </h3>
              </div>

              <div className="glass-card divide-y divide-slate-200/80 rounded-3xl p-2">
                {webPublications.map((pub) => (
                  <article key={pub.id} className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${CATEGORY_BADGE_STYLE[pub.category]}`}
                      >
                        {localizePublicationCategory(pub.category, lang)}
                      </span>
                      <span className="font-mono text-xs font-medium text-slate-600">
                        {localizePeriod(pub.date, lang)}
                      </span>
                    </div>

                    <h4 className="mt-2.5 text-sm font-bold leading-snug text-slate-950 sm:text-base">
                      {pick(pub.title)}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-slate-600">
                      {pub.publisher}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {pick(pub.summary)}
                    </p>

                    {pub.linkUrl ? (
                      <a
                        href={pub.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lando-trigger mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-800 hover:text-blue-950"
                      >
                        <span className="lando-roll">
                          <span className="lando-roll-text">
                            {t("Baca Selengkapnya", "Read Publication")}
                          </span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600">
                        <FileText
                          className="h-3.5 w-3.5 text-slate-500"
                          aria-hidden="true"
                        />
                        <span>
                          {t(
                            "Arsip Redaksi / Modul Terdokumentasi",
                            "Editorial Archive / Documented Module"
                          )}
                        </span>
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </ScrollReveal>

            {/* Right Bottom: Verified Licenses & Certifications */}
            <ScrollReveal variant="fade-up" delay={180}>
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-slate-950 sm:text-lg">
                  {t(
                    "Lisensi & Sertifikasi Terverifikasi",
                    "Verified Licenses & Certifications"
                  )}
                </h3>
              </div>

              <div className="glass-card divide-y divide-slate-200/80 rounded-3xl p-2">
                {webCertifications.map((cert) => (
                  <div key={cert.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <BadgeCheck
                            className="h-4 w-4 shrink-0 text-blue-800"
                            aria-hidden="true"
                          />
                          <h4 className="text-sm font-bold text-slate-950">
                            {pick(cert.name)}
                          </h4>
                        </div>
                        <p className="mt-1 text-xs font-medium text-slate-700">
                          {cert.issuer} ·{" "}
                          <span className="font-mono text-slate-600">
                            {localizePeriod(cert.issueDate, lang)}
                          </span>
                        </p>
                        {cert.credentialId && (
                          <p className="mt-1 font-mono text-xs text-slate-600">
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lando-trigger inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50/70 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                        >
                          <span className="lando-roll">
                            <span className="lando-roll-text">
                              {t("Verifikasi", "Verify")}
                            </span>
                          </span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {cert.skillTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-700"
                        >
                          {localizeSkillTag(tag, lang)}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
