# Phased Implementation Plan (`PLAN.md`)

Peta jalan eksekusi bertahap untuk membangun **`rohman-portfolio`** dari fondasi spesifikasi hingga tayang penuh di cloud (**GitHub + Google Sheets + Vercel**).

---

## Phase 1: Fondasi Dokumen & Database Cloud Google Sheets
Tujuan: Menyiapkan pusat data tunggal (*Single Source of Truth*) agar seluruh isi portofolio dan CV terkurasi rapi dalam Bahasa Indonesia & Inggris.

- [x] **1.1** Menyusun 5 dokumen spesifikasi fondasi (`PRD.md`, `ARCHITECTURE.md`, `SCHEMA.md`, `RULES.md`, `PLAN.md`) di direktori kerja non-OneDrive.
- [x] **1.2** Membuat Spreadsheet baru di akun Google pemilik (`Rohman_Portfolio_CMS_Database`) dengan 6 tab sesuai `SCHEMA.md`:
  - `Profile`
  - `Pillars_Skills`
  - `Case_Studies`
  - `Experiences`
  - `Stories_Publications`
  - `Certifications`
- [x] **1.3** Mengisi data awal (*initial curated dataset*) ke dalam ke-6 tab dari hasil bedah CV 3 halaman + kurasi proyek terbaik (lengkap `ID` & `EN`, bebas salah ketik, urutan *Google Student Ambassador* & *Novo Club* di prioritas atas, serta backup lokal di `cms-seed/`).
- [x] **1.4** Mencatat `GOOGLE_SHEETS_ID` (`1XcbqgZUQYXRgsNgDL3dRc75Ssisf4T_o5fbLhrfCLwI`) dan menyiapkan panduan *Publish to Web / Viewer Link* untuk konektor Next.js.

---

## Phase 2: Inisiasi Proyek Next.js & Integrasi GitHub Cloud
Tujuan: Mendirikan kerangka kode modern di luar OneDrive dan menghubungkannya langsung ke repositori GitHub.

- [x] **2.1** Inisiasi aplikasi **Next.js (App Router + TypeScript strict + Tailwind CSS + Zod)** di root workspace repositori proyek.
- [x] **2.2** Menyiapkan `.gitignore` ketat, `.env.example`, token warna *Luminous Soft-Glassmorphism* (`DESIGN.md`), dan konfigurasi tipografi (`Plus Jakarta Sans` & `JetBrains Mono`).
- [x] **2.3** Verifikasi repositori Git lokal terhubung ke remote GitHub (`github.com/nur-rohman2084/myporto`).

---

## Phase 3: Mesin Otomasi Data, GitHub API & Sistem Dwibahasa (`ID` | `EN`)
Tujuan: Memastikan data dari Google Sheets dan GitHub mengalir otomatis dengan aman dan tahan gangguan.

- [x] **3.1** Membangun tipe data TypeScript & validator **Zod** (`src/types/portfolio.ts`) sesuai kontrak `SCHEMA.md`.
- [x] **3.2** Membuat `src/data/fallback-seed.ts` berisi data terkurasi lengkap sebagai jaring pengaman (*zero-downtime fallback*).
- [x] **3.3** Membangun `src/lib/sheets.ts` (penarik 6 tab Google Sheets dengan ISR *cache* 30 menit + *graceful row skipping*) dan `src/lib/github.ts` (penarik repositori `nur-rohman2084` berfilter topic `portfolio` & penyaring repo kosong).
- [x] **3.4** Membangun `LanguageContext` (`ID` / `EN` instant switcher dengan persistensi `localStorage`) beserta helper pemilihan teks dwibahasa.

---

## Phase 4: Pembangunan Antarmuka Portofolio Publik (`/`)
Tujuan: Menghadirkan halaman portofolio bergaya *Modern Editorial* yang memukau HR dalam 15 detik pertama.

- [x] **4.1** **Navbar & Hero Section:** Sakelar bahasa `ID | EN`, badge status magang, *Brand Statement*, foto potret kaca & kartu *sparkline*, 3+ kredensial utama, dan CTA Email/LinkedIn *(tanpa tombol unduh CV publik)*.
- [x] **4.2** **The 4 Pillars Grid & Tools Strip:** Kartu visual *Math (How I Think) · Storytelling (How I Communicate) · Leadership (How I Guide) · Teamwork (How I Execute)* + deretan *Analytical Stack*.
- [x] **4.3** **Selected Case Studies & Collaborative Work:** Kartu pratinjau analitis & modal kaca aksesibel (*01 Problem, 02 Math & Analytical Approach, 03 Teamwork & My Role, 04 Key Story & Impact*) untuk 6 proyek unggulan.
- [x] **4.4** **4-Step Process (`01–04`) + Leadership & Public Storytelling:** Alur kerja analitis + timeline berdampak tinggi ber-*metric badges* + kartu bacaan jurnalisme riset LPM Kentingan & edukasi AI Google Student Ambassador.
- [x] **4.5** **Verified Certifications & Live GitHub Lab:** Daftar sertifikasi ringkas bertombol `Verify ↗` + grid otomatis repositori GitHub `nur-rohman2084` dengan filter topik.
- [x] **4.6** **Footer & Responsive Polish:** Tautan kontak bersih (Email & LinkedIn, 0% ekspos nomor HP) + tautan ikon gembok kecil menuju `/cv-studio`.

---

## Phase 5: Pembangunan Private ATS CV Studio (`/cv-studio`)
Tujuan: Memberikan mesin cetak PDF CV 1 halaman pribadi yang otomatis mengikuti pembaruan Google Sheets.

- [x] **5.1** Membangun endpoint keamanan server `POST /api/cv/unlock` (verifikasi `CV_ACCESS_PIN` dengan `timingSafeEqual`, proteksi *rate-limit*, dan penyuntikan `PRIVATE_PHONE_NUMBER` dari server env) serta `POST /api/revalidate` (*Sync Data Sekarang*).
- [x] **5.2** Membangun halaman `/cv-studio` dengan layar kunci PIN, pemilih bahasa (`ID` / `EN`), dan pemilih fokus posisi (`All-Rounder`, `Data & Business Analyst`, `Leadership, Strategy & MT`).
- [x] **5.3** Membangun komponen cetak `AtsCvDocument` 1 halaman A4 presisi (`@media print`) yang menghasilkan PDF teks murni ramah ATS dengan penamaan file otomatis.

---

## Phase 6: Standarisasi Repo GitHub Pendukung, QA & Deploy Vercel
Tujuan: Memastikan seluruh tautan proyek hidup, kode bebas error, dan website online 24/7.

- [x] **6.1** Menyiapkan standarisasi repositori GitHub pendukung pemilik (`src/lib/github.ts` otomatis menyembunyikan repo kosong `anava` & `arsip`, memperkaya metadata `pemodelan-matematika`, `datsa`, `arsip1.0`, serta menyediakan panduan topik `portfolio` & deskripsi di `cms-seed/GITHUB_REPO_STANDARDIZATION.md`).
- [x] **6.2** Menjalankan verifikasi menyeluruh (`npx tsc --noEmit` 0 error, `npm run lint` 0 error, `npm run build` 0 error, audit keamanan 0 kebocoran Nomor WA/PIN, uji switch `ID/EN`, uji PIN salah vs benar & rate-limit di `/cv-studio`, serta uji ekspor PDF A4 1 halaman di 3 *track*).
- [x] **6.3** Menyiapkan `README.md` produksi, `robots.ts` (`disallow: /cv-studio, /api/`), `vercel.json`, serta panduan lengkap penyetelan `GOOGLE_SHEETS_ID`, `CV_ACCESS_PIN`, dan `PRIVATE_PHONE_NUMBER` di *Environment Variables* Vercel.
