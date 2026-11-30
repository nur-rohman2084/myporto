# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **HR Recruiters (Primary):** Evaluating internship candidates under tight time constraints (15–30 second initial scan, often on mobile or laptop). Their job is to quickly validate academic background, communication quality, leadership credibility, and role fit before shortlisting or reaching out via email/LinkedIn.
- **Data, Business & Strategy Hiring Managers (Primary):** Reviewing shortlisted candidates in greater depth (2–5 minutes). Their job is to inspect analytical problem-framing (`Problem → Approach → Teamwork → Impact`), dashboard/modeling rigor, collaborative role clarity, and real code repositories on GitHub.
- **Research & Community Collaborators (Secondary):** Exploring research journalism, AI ethics advocacy, and organizational track record (1–3 minutes).
- **Mohamad Nur Rohman — Site Owner (Private Operator):** Maintaining a single source of truth from mobile or desktop via Google Sheets and GitHub topics, and generating tailored 1-page ATS-ready PDF CVs on demand via the PIN-protected `/cv-studio` workspace in under 2 minutes.

## Product Purpose

`rohman-portfolio` is a bilingual (`ID` / `EN`) personal branding hub and private automated ATS CV engine for Mohamad Nur Rohman (Undergraduate in Mathematics, Universitas Sebelas Maret) targeting the 2026/2027 internship recruitment cycle across Data & Business Analytics, Product/Project Strategy, and Management Trainee roles. Success means recruiters grasp capability fit within 15–30 seconds and initiate contact via email or LinkedIn, while the owner maintains both public portfolio proof and 1-page ATS CVs from one structured data source without manual document re-editing.

## Positioning

Positions Mohamad Nur Rohman at the intersection of four core capability pillars — **Math (*How I Think*)**, **Storytelling (*How I Communicate*)**, **Leadership (*How I Guide*)**, and **Teamwork (*How I Execute*)** — backed by a dual-surface architecture: a public evidence hub synced from a 6-tab Google Sheets CMS and live GitHub `portfolio`-tagged repositories, paired with a server-side PIN-locked 1-page A4 ATS CV generator (`/cv-studio`) that injects private contact details strictly on the server after authentication.

## Operating Context

- Recruiters and hiring managers typically open the portfolio URL (`https://porto-coral-nine.vercel.app/`) from job applications, LinkedIn, or tailored PDF CVs across both mobile phones and desktop browsers, toggling seamlessly between English (`EN`, default) and Bahasa Indonesia (`ID`).
- Content updates happen asynchronously via a 6-tab Google Spreadsheet (`Profile`, `Pillars_Skills`, `Case_Studies`, `Experiences`, `Stories_Publications`, `Certifications`) and GitHub repository topics (`portfolio`, `portfolio-featured`), with automatic Zod-validated fallback to local seed data (`src/data/fallback-seed.ts`) if external APIs are unreachable.
- Private CV generation happens in `/cv-studio`, where the owner unlocks the workspace with a server-verified PIN, chooses language (`ID` / `EN`) and role track (`All-Rounder`, `Data & Business Analyst`, or `Leadership, Strategy & MT`), optionally triggers on-demand revalidation, and prints a strict 1-page A4 ATS PDF.

## Capabilities and Constraints

- **Instant Bilingual Switching (`ID` | `EN`):** Client-side language switch with `localStorage` persistence (`en` default) and publication-grade parity across both languages.
- **Strict Public Privacy Guardrails (Non-Negotiable):**
  - Never expose personal phone/WhatsApp numbers, detailed street addresses, or ID cards (KTP/KTM) in public pages, frontend bundles, public Google Sheets tabs, or GitHub commits.
  - Never offer a public CV download button on `/`; all public outreach routes exclusively to email (`nurrhmn2084@gmail.com`) and LinkedIn (`linkedin.com/in/nurrohman2084`).
  - Keep `CV_ACCESS_PIN` and `PRIVATE_PHONE_NUMBER` strictly server-only (no `NEXT_PUBLIC_` prefix), verified via constant-time comparison (`crypto.timingSafeEqual`), IP rate limiting, and `HttpOnly; SameSite=Strict` cookies.
- **ATS 1-Page Print Integrity (`/cv-studio`):** Exported CVs must fit strictly on 1 A4 page in pure single-column text for ATS parsers (capped at top role-relevant experiences and projects, no skill percentage bars, no nested tables, no portrait photo in the CV).
- **Resilient External Data Parsing:** All Google Sheets CSV and GitHub REST API responses must pass Zod validation and degrade gracefully to `src/data/fallback-seed.ts` without `500` errors.

## Brand Commitments

- **Identity & Name:** Mohamad Nur Rohman.
- **Core Brand Statement:**
  - EN: *"Where Mathematical Logic Meets Clear Storytelling & Collaborative Leadership."*
  - ID: *"Menjembatani Logika Matematika, Data Storytelling, dan Kepemimpinan Kolaboratif untuk Memecahkan Masalah Nyata."*
- **Positioning Title Rule:** Never label professional headline identity as *"Intern"* (e.g., no *"Data Analyst Intern"*); frame identity around practitioner capability while surfacing internship availability explicitly in a dedicated availability status badge.
- **Voice & Copywriting Rule (*Show, Don't Claim*):** Every capability claim must pair concrete action, team/stakeholder context, and measurable outcome or artifact; avoid empty trait adjectives and correct legacy typos (`Head of Division`, proper month capitalization).
- **Honest Competition Framing:** Non-winning competition entries (*Saku Sehat Gojek Case, Archive Academy, Anava Dataverse, Digital Twin PLN, Smart AgriTech*) must never claim false winner/finalist titles; frame them transparently as Selected Case Studies & Collaborative Team Projects highlighting analytical rigor and `Teamwork & My Role`.
- **Curated Credentials:** Include only competency-tested, project-graduated, or selective certifications with verification links — never passive webinar attendance certificates or full-size certificate image galleries.

## Evidence on Hand

- **Verified Institutional & Organizational Anchors:** Undergraduate in Mathematics at Universitas Sebelas Maret (UNS), Google Student Ambassador 2025, Head of Division Event Project at Novo Club Batch 4, Research Editorial Staff at LPM Kentingan, and 3x program/event coordinator (`90%+` participant satisfaction across `70+` participants, `20+` cross-division staff coordinated, `100+` submissions/data entries verified).
- **Curated Case Studies & Seed Data:** Structured bilingual case studies, leadership records, research publications, and verified credentials in `src/data/fallback-seed.ts` and `cms-seed/` (synced with the 6-tab Google Sheets CMS).
- **Portrait Asset:** Transparent cutout portrait at `public/images/rohman-portrait.webp`.
- **Live Code Repositories:** Public repositories under `github.com/nur-rohman2084` filtered by the `portfolio` topic (`src/lib/github.ts`).
- **Explicit Absences (Do Not Fabricate):** No external client/manager quote testimonials (replaced intentionally by verified metrics, publications, and credential verification links), no fabricated competition awards, and no public downloadable CV file.

## Product Principles

1. **15-Second Recruiter Clarity First:** Every public surface must make identity, capability pillars, institutional proof, and internship availability effortless to verify within seconds, without burying facts behind gimmicks.
2. **Evidence Over Adjectives:** Prove mathematical thinking, storytelling, leadership, and teamwork through structured case studies, real metrics, publications, and live repositories rather than self-praise.
3. **Privacy by Architecture:** Protect personal phone numbers and tailored CVs behind server-enforced authentication while keeping professional email and LinkedIn frictionless for recruiters.
4. **Update Once, Ship Everywhere:** Preserve a single bilingual data pipeline that powers both the public web portfolio and role-targeted 1-page ATS CVs without manual formatting drift.

## Accessibility & Inclusion

- Target **WCAG AA** contrast compliance minimum across all interactive and reading surfaces, full keyboard operability (including modals, language switcher, and PIN gate), descriptive `aria-label` attributes on icon controls, and strict respect for `prefers-reduced-motion`.
- Maintain equal clarity and professional tone across both **English (`EN`)** and **Bahasa Indonesia (`ID`)**, and ensure mobile-first usability for recruiters opening links on phones.
