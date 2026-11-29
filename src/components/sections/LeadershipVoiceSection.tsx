"use client";

import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpenText,
  Briefcase,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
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
  "Research Journalism": "bg-indigo-50 text-indigo-700 border-indigo-200/70",
  "AI & Tech Advocacy": "bg-violet-50 text-violet-700 border-violet-200/70",
  "Data Infographic": "bg-amber-50 text-amber-700 border-amber-200/70",
  "Analytical Essay": "bg-cyan-50 text-cyan-700 border-cyan-200/70",
};

export function LeadershipVoiceSection({
  experiences,
  publications,
  certifications,
}: LeadershipVoiceSectionProps) {
  const { pick, pickList, t } = useLanguage();

  const webExperiences = experiences.filter((item) => item.showInWeb);
  const webPublications = publications.filter((item) => item.showInWeb);
  const webCertifications = certifications.filter((item) => item.showInWeb);

  return (
    <section
      id="leadership"
      className="aurora-band scroll-mt-28 border-y border-white/75 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600">
            {t(
              "KEPEMIMPINAN, SUARA PUBLIK & KREDENSIAL",
              "LEADERSHIP, PUBLIC VOICE & CREDENTIALS"
            )}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
            {t(
              "Rekam Jejak Kepemimpinan, Jurnalisme Riset & Sertifikasi Terverifikasi",
              "Leadership Track Record, Public Storytelling & Verified Licenses"
            )}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t(
              "Bukti nyata eksekusi lintas organisasi, komunikasi publik berbasis riset, serta lisensi kompetensi terkurasi.",
              "Concrete evidence of cross-functional leadership, primary-source public communication, and verified technical competencies."
            )}
          </p>
        </div>

        {/* 2-Column Bento Layout (DESIGN.md Section 5.7) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column (7/12): Leadership & Collaboration Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-2xs">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-slate-950 sm:text-lg">
                  {t("Kepemimpinan & Kolaborasi Utama", "Selected Leadership & Impact")}
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-500">
                {webExperiences.length} {t("Peran Inti", "Key Roles")}
              </span>
            </div>

            <div className="space-y-4">
              {webExperiences.map((exp) => {
                const bullets = pickList(exp.bullets);
                return (
                  <article
                    key={exp.id}
                    className="glass-card glass-card-interactive rounded-3xl p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-base font-semibold text-slate-950 sm:text-lg">
                          {pick(exp.role)}
                        </h4>
                        <p className="text-xs font-medium text-indigo-600 sm:text-sm">
                          {exp.organization}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {exp.impactMetric && (
                          <span className="rounded-full border border-emerald-200/80 bg-emerald-50/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700">
                            {exp.impactMetric}
                          </span>
                        )}
                        <span className="font-mono text-xs text-slate-500">
                          {pick(exp.period)}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-3.5 space-y-2 border-t border-slate-200/75 pt-3.5">
                      {bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Column (5/12): Stories/Publications + Verified Certifications */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            {/* Right Top: Stories & Publications */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100/80 text-amber-700">
                  <BookOpenText className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  {t("Riset, Cerita Data & Advokasi AI", "Stories & Public Voice")}
                </h3>
              </div>

              <div className="space-y-3.5">
                {webPublications.map((pub) => (
                  <article
                    key={pub.id}
                    className="glass-card glass-card-interactive rounded-3xl p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${CATEGORY_BADGE_STYLE[pub.category]}`}
                      >
                        {pub.category}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {pub.date}
                      </span>
                    </div>

                    <h4 className="mt-2.5 text-sm font-bold leading-snug text-slate-900 sm:text-base">
                      {pick(pub.title)}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {pub.publisher}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {pick(pub.summary)}
                    </p>

                    {pub.linkUrl && (
                      <a
                        href={pub.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                      >
                        <span>{t("Baca Selengkapnya", "Read Publication")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Right Bottom: Verified Licenses & Certifications (Clean LinkedIn-style rows) */}
            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100/80 text-indigo-700">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  {t(
                    "Lisensi & Sertifikasi Terverifikasi",
                    "Verified Licenses & Certifications"
                  )}
                </h3>
              </div>

              <div className="glass-card divide-y divide-slate-200/75 rounded-3xl p-2">
                {webCertifications.map((cert) => (
                  <div key={cert.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <BadgeCheck
                            className="h-4 w-4 shrink-0 text-indigo-600"
                            aria-hidden="true"
                          />
                          <h4 className="text-sm font-bold text-slate-900">
                            {pick(cert.name)}
                          </h4>
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-slate-600">
                          {cert.issuer} ·{" "}
                          <span className="font-mono text-slate-500">
                            {cert.issueDate}
                          </span>
                        </p>
                        {cert.credentialId && (
                          <p className="mt-1 font-mono text-[11px] text-slate-400">
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {cert.skillTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-slate-100/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
