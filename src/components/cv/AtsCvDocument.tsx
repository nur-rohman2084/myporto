"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { PrivateContactPayload } from "@/lib/cv-auth";
import type { TailoredCvDocumentData } from "@/lib/cv-filter";
import type { PortfolioProfile } from "@/types/portfolio";

interface AtsCvDocumentProps {
  profile: PortfolioProfile;
  privateContact: PrivateContactPayload;
  cvData: TailoredCvDocumentData;
}

function cleanDisplayUrl(rawUrl: string): string {
  return rawUrl
    .trim()
    .replace(/^https?:\/\/(www\.)?/i, "")
    .replace(/\/$/, "");
}

/**
 * Pure 1-Column A4 ATS-Compliant CV Document (`DESIGN.md` Section 6 & `RULES.md` 4.2)
 * - Semantic HTML (`<article>`, `<header>`, `<h1>`, `<section>`, `<h2>`, `<h3>`, `<p>`, `<ul>`, `<li>`)
 * - Pure black `#000000` ink on `#FFFFFF` sheet (zero photos, zero skill bars, zero multi-column tables)
 * - Strict 6-part recruiter hierarchy engineered to fit cleanly on 1 A4 page:
 *   1. Contact Header (with server-injected Private WhatsApp/Phone)
 *   2. Professional Summary
 *   3. Education
 *   4. Selected Leadership & Organizational Experience
 *   5. Selected Analytical & Collaborative Projects
 *   6. Core Competencies & Verified Certifications
 */
export function AtsCvDocument({
  profile,
  privateContact,
  cvData,
}: AtsCvDocumentProps) {
  const { pick, pickList, t } = useLanguage();

  const domicileText = pick(privateContact.domicile);
  const contactSegments = [
    domicileText,
    privateContact.phone || null,
    profile.email,
    cleanDisplayUrl(profile.linkedin_url),
    cleanDisplayUrl(profile.github_url),
  ].filter((segment): segment is string => Boolean(segment && segment.trim()));

  return (
    <article
      aria-label={t(
        "Dokumen CV ATS 1 Halaman Mohamad Nur Rohman",
        "1-Page ATS CV Document of Mohamad Nur Rohman"
      )}
      className="ats-cv-sheet mx-auto w-full max-w-[210mm] rounded-sm border border-slate-200/90 bg-white p-6 font-sans text-[#000000] shadow-[0_20px_50px_-15px_rgba(15,23,42,0.18)] sm:min-h-[297mm] sm:p-[11mm_13mm]"
      style={{
        fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif",
      }}
    >
      {/* 1. HEADER KONTAK (Name, Positioning Subtitle, Complete Single-Line Contact) */}
      <header className="border-b-[1.5px] border-black pb-2 text-center">
        <h1
          className="text-[18pt] font-bold uppercase tracking-[0.03em] text-black leading-tight"
          style={{
            fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif",
            letterSpacing: "0.03em",
          }}
        >
          {pick(profile.full_name)}
        </h1>

        <p className="mt-0.5 text-[9.5pt] font-semibold text-black leading-snug">
          {pick(cvData.rolePositioning)}
        </p>

        <p className="mt-1 text-[8.6pt] font-normal text-black leading-snug">
          {contactSegments.join("  |  ")}
        </p>
      </header>

      {/* 2. RINGKASAN PROFESIONAL / PROFESSIONAL SUMMARY */}
      <section className="mt-2.5">
        <h2
          className="border-b border-black pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.06em] text-black"
          style={{
            fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif",
          }}
        >
          {t("Ringkasan Profesional", "Professional Summary")}
        </h2>
        <p className="mt-1 text-justify text-[8.9pt] leading-[1.35] text-black">
          {pick(cvData.summary)}
        </p>
      </section>

      {/* 3. PENDIDIKAN / EDUCATION */}
      <section className="mt-2.5">
        <h2
          className="border-b border-black pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.06em] text-black"
          style={{
            fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif",
          }}
        >
          {t("Pendidikan", "Education")}
        </h2>

        <div className="mt-1 space-y-1">
          <div>
            <div className="flex items-baseline justify-between gap-2 text-[9.2pt] leading-snug">
              <h3
                className="font-bold text-black"
                style={{
                  fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif",
                }}
              >
                {pick(profile.education_uni)}
              </h3>
              <span className="shrink-0 text-[8.6pt] font-semibold text-black">
                {pick(profile.education_period)}
              </span>
            </div>
            <p className="text-[8.8pt] italic leading-snug text-black">
              {pick(profile.education_major)}
            </p>
          </div>

          <div className="flex items-baseline justify-between gap-2 text-[8.7pt] leading-snug">
            <span className="font-medium text-black">
              {pick(profile.education_hs)}
            </span>
            <span className="shrink-0 text-[8.5pt] text-black">
              {pick(profile.education_hs_period)}
            </span>
          </div>
        </div>
      </section>

      {/* 4. KEPEMIMPINAN & PENGALAMAN TERPILIH */}
      <section className="mt-2.5">
        <h2
          className="border-b border-black pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.06em] text-black"
          style={{
            fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif",
          }}
        >
          {t(
            "Kepemimpinan & Pengalaman Organisasi Terpilih",
            "Selected Leadership & Organizational Experience"
          )}
        </h2>

        <div className="mt-1 space-y-1.5">
          {cvData.experiences.map((exp) => {
            // Cap at 2 strongest quantified bullets per role so 4 roles fit cleanly on 1 A4 page
            const bullets = pickList(exp.bullets).slice(0, 2);
            return (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-2 text-[9pt] leading-snug">
                  <h3
                    className="font-bold text-black"
                    style={{
                      fontFamily:
                        "var(--font-inter), Arial, Helvetica, sans-serif",
                    }}
                  >
                    <span>{pick(exp.role)}</span>
                    <span className="font-normal"> — {exp.organization}</span>
                  </h3>
                  <span className="shrink-0 text-[8.5pt] font-semibold text-black">
                    {pick(exp.period)}
                  </span>
                </div>

                <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[8.7pt] leading-[1.32] text-black">
                  {bullets.map((bullet, idx) => (
                    <li key={`${exp.id}-b-${idx}`}>{bullet}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. PROYEK ANALITIS & KOLABORATIF TERPILIH */}
      <section className="mt-2.5">
        <h2
          className="border-b border-black pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.06em] text-black"
          style={{
            fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif",
          }}
        >
          {t(
            "Proyek Analitis & Kolaboratif Terpilih",
            "Selected Analytical & Collaborative Projects"
          )}
        </h2>

        <div className="mt-1 space-y-1.5">
          {cvData.caseStudies.map((study) => {
            const bullets = pickList(study.cvBullets).slice(0, 2);
            const topStack = study.techStack.slice(0, 5).join(", ");
            return (
              <div key={study.slug} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-2 text-[9pt] leading-snug">
                  <h3
                    className="font-bold text-black"
                    style={{
                      fontFamily:
                        "var(--font-inter), Arial, Helvetica, sans-serif",
                    }}
                  >
                    <span>{pick(study.title)}</span>
                    {topStack && (
                      <span className="text-[8.4pt] font-normal italic">
                        {" "}
                        ({topStack})
                      </span>
                    )}
                  </h3>
                  <span className="shrink-0 text-[8.5pt] font-semibold text-black">
                    {study.period}
                  </span>
                </div>

                <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[8.7pt] leading-[1.32] text-black">
                  {bullets.map((bullet, idx) => (
                    <li key={`${study.slug}-b-${idx}`}>{bullet}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. KEAHLIAN INTI & SERTIFIKASI TERVERIFIKASI */}
      <section className="mt-2.5">
        <h2
          className="border-b border-black pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.06em] text-black"
          style={{
            fontFamily: "var(--font-inter), Arial, Helvetica, sans-serif",
          }}
        >
          {t(
            "Keahlian Inti & Sertifikasi Terverifikasi",
            "Core Competencies & Verified Certifications"
          )}
        </h2>

        {/* Grouped Skills (Pure Text — 100% ATS Parseable) */}
        <ul className="mt-1 space-y-0.5 text-[8.7pt] leading-[1.32] text-black">
          {cvData.skillCategories.map((group) => (
            <li key={group.category.en}>
              <span className="font-bold">{pick(group.category)}: </span>
              <span>{group.items.join("; ")}</span>
            </li>
          ))}
        </ul>

        {/* Verified Licenses & Certifications */}
        {cvData.certifications.length > 0 && (
          <div className="mt-1.5 border-t border-black/30 pt-1">
            <p className="text-[8.7pt] font-bold text-black">
              {t("Lisensi & Sertifikasi:", "Licenses & Certifications:")}
            </p>
            <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[8.6pt] leading-[1.3] text-black">
              {cvData.certifications.map((cert) => (
                <li key={cert.id}>
                  <span className="font-semibold">{pick(cert.name)}</span>
                  <span> — {cert.issuer}</span>
                  <span> ({cert.issueDate})</span>
                  {cert.credentialId && (
                    <span className="text-[8.2pt]">
                      {" "}
                      [ID: {cert.credentialId}]
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </article>
  );
}
