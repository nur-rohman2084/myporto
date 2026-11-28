# Phased Implementation Plan (`PLAN.md`)

Peta jalan eksekusi bertahap untuk membangun **`rohman-portfolio`** dari fondasi spesifikasi hingga tayang penuh di cloud (**GitHub + Google Sheets + Vercel**).

---

## Phase 1: Fondasi Dokumen & Database Cloud Google Sheets
Tujuan: Menyiapkan pusat data tunggal (*Single Source of Truth*) agar seluruh isi portofolio dan CV terkurasi rapi dalam Bahasa Indonesia & Inggris.

- [x] **1.1** Menyusun 5 dokumen spesifikasi fondasi (`PRD.md`, `ARCHITECTURE.md`, `SCHEMA.md`, `RULES.md`, `PLAN.md`) di direktori kerja non-OneDrive.
- [ ] **1.2** Membuat Spreadsheet baru di akun Google pemilik (`Rohman_Portfolio_CMS_Database`) dengan 6 tab sesuai `SCHEMA.md`:
  - `Profile`
  - `Pillars_Skills`
  - `Case_Studies`
  - `Experiences`
  - `Stories_Publications`
  - `Certifications`
- [ ] **1.3** Mengisi data awal (*initial curated dataset*) ke dalam ke-6 tab dari hasil bedah CV 3 halaman + kurasi proyek terbaik di 28 folder lokal (lengkap `ID` & `EN`, bebas salah ketik, urutan *Google Student Ambassador* & *Novo Club* di prioritas atas).
- [ ] **1.4** Mengaktifkan akses baca untuk konektor Next.js (Publish to Web CSV per tab / Google Sheets Read API) dan mencatat `GOOGLE_SHEETS_ID`.

---

## Phase 2: Inisiasi Proyek Next.js & Integrasi GitHub Cloud
Tujuan: Mendirikan kerangka kode modern di luar OneDrive dan menghubungkannya langsung ke repositori GitHub.

- [ ] **2.1** Inisiasi aplikasi **Next.js (App Router + TypeScript + Tailwind CSS)** di `C:\Users\Lenovo\.gemini\antigravity\scratch\rohman-portfolio`.
- [ ] **2.2** Menyiapkan `.gitignore` ketat, `.env.example`, dan konfigurasi tipografi editorial (`Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`).
- [ ] **2.3** Inisiasi Git lokal (`git init`) dan menghubungkan ke repositori cloud baru `github.com/nur-rohman2084/rohman-portfolio`.

---

## Phase 3: Mesin Otomasi Data, GitHub API & Sistem Dwibahasa (`ID` | `EN`)
Tujuan: Memastikan data dari Google Sheets dan GitHub mengalir otomatis dengan aman dan tahan gangguan.

- [ ] **3.1** Membangun tipe data TypeScript & validator **Zod** (`src/types/portfolio.ts`) sesuai kontrak `SCHEMA.md`.
- [ ] **3.2** Membuat `src/data/fallback-seed.ts` berisi data terkurasi lengkap sebagai jaring pengaman (*zero-downtime fallback*).
- [ ] **3.3** Membangun `src/lib/sheets.ts` (penarik 6 tab Google Sheets dengan ISR *cache* 30 menit) dan `src/lib/github.ts` (penarik repositori `nur-rohman2084` berfilter topic `portfolio`).
- [ ] **3.4** Membangun `LanguageContext` (`ID` / `EN` instant switcher) beserta helper pemilihan teks dwibahasa.

---

## Phase 4: Pembangunan Antarmuka Portofolio Publik (`/`)
Tujuan: Menghadirkan halaman portofolio bergaya *Modern Editorial* yang memukau HR dalam 15 detik pertama.

- [ ] **4.1** **Navbar & Hero Section:** Sakelar bahasa `ID | EN`, badge status magang, *Brand Statement*, 3 kredensial utama, dan CTA Email/LinkedIn *(tanpa tombol unduh CV publik)*.
- [ ] **4.2** **The 4 Pillars Grid:** Kartu visual *Math (How I Think) · Storytelling (How I Communicate) · Leadership (How I Guide) · Teamwork (How I Execute)*.
- [ ] **4.3** **Selected Case Studies & Collaborative Work:** Kartu & panel detail studi kasus (*Problem, Approach, Teamwork & My Role, Key Story/Impact*) untuk 5 proyek unggulan (*Visbi Marketing BI, Klasterisasi IPM Streamlit, Simulasi RDA Karhutla, Smart Thermal Plate, Saku Sehat PRD*).
- [ ] **4.4** **Leadership, Teamwork & Public Storytelling:** Timeline berdampak tinggi dengan *metric badges* + seksi bacaan jurnalisme riset LPM Kentingan & edukasi AI Google Student Ambassador.
- [ ] **4.5** **Verified Certifications & Live GitHub Lab:** Daftar sertifikasi ringkas bertombol `Verify ↗` + grid otomatis repositori GitHub dengan filter topik.
- [ ] **4.6** **Footer & Responsive Polish:** Tautan kontak langsung + tautan ikon gembok kecil menuju `/cv-studio`.

---

## Phase 5: Pembangunan Private ATS CV Studio (`/cv-studio`)
Tujuan: Memberikan mesin cetak PDF CV 1 halaman pribadi yang otomatis mengikuti pembaruan Google Sheets.

- [ ] **5.1** Membangun endpoint keamanan server `POST /api/cv/unlock` (verifikasi `CV_ACCESS_PIN` dengan `timingSafeEqual`, proteksi *rate-limit*, dan penyuntikan `PRIVATE_PHONE_NUMBER` dari server env) serta `POST /api/revalidate` (*Sync Data Sekarang*).
- [ ] **5.2** Membangun halaman `/cv-studio` dengan layar kunci PIN, pemilih bahasa (`ID` / `EN`), dan pemilih fokus posisi (`All-Rounder`, `Data & Business Analyst`, `Leadership, Strategy & MT`).
- [ ] **5.3** Membangun komponen cetak `AtsCvDocument` 1 halaman A4 presisi (`@media print`) yang menghasilkan PDF teks murni ramah ATS dengan penamaan file otomatis.

---

## Phase 6: Standarisasi Repo GitHub Pendukung, QA & Deploy Vercel
Tujuan: Memastikan seluruh tautan proyek hidup, kode bebas error, dan website online 24/7.

- [ ] **6.1** Merapikan repositori GitHub pendukung pemilik:
  - Mengubah `tbp-analisis-real-sensor-ml` ke **Public** + tambah `README.md` & topic `portfolio`.
  - Menambahkan `README.md` studi kasus & topic `portfolio` pada `pemodelan-matematika` dan `datsa`.
  - Mengunggah repo bersih `indonesia-ipm-clustering` (beserta penggabungan ulang `apk.py` + datasetnya) & menyembunyikan repo kosong (`anava`, `arsip`).
- [ ] **6.2** Menjalankan verifikasi menyeluruh (`npm run build`, uji responsif mobile, uji switch `ID/EN`, uji PIN salah vs benar di `/cv-studio`, dan uji hasil ekspor PDF 1 halaman).
- [ ] **6.3** *Push* kode final ke GitHub dan *deploy* ke **Vercel** dengan menyetel `GOOGLE_SHEETS_ID`, `CV_ACCESS_PIN`, dan `PRIVATE_PHONE_NUMBER` di pengaturan *Environment Variables* Vercel.
