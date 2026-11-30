# Mohamad Nur Rohman — Bilingual Portfolio Hub & Private Auto-CV ATS Studio

**Live Production Architecture:** Next.js 16 (App Router) · TypeScript (`strict`) · Tailwind CSS v4 (*Luminous Aurora Glass*) · Zod · Google Sheets 6-Tab CMS · GitHub REST API v3 · Private PIN-Protected 1-Page A4 ATS CV Engine.

> *"Where Mathematical Logic Meets Clear Storytelling & Collaborative Leadership."*  
> *("Menjembatani Logika Matematika, Data Storytelling, dan Kepemimpinan Kolaboratif untuk Memecahkan Masalah Nyata.")*

---

## 1. Ringkasan Ekosistem Proyek

Repositori ini merupakan pusat *personal branding* dwibahasa (`ID` | `EN`) sekaligus mesin pembuat CV ATS 1 halaman otomatis milik **Mohamad Nur Rohman** (S1 Matematika Universitas Sebelas Maret · Google Student Ambassador 2025 · Head of Division Event Project Novo Club Batch 4 · Staf Redaksi Riset LPM Kentingan).

### Fitur Utama
1. **Halaman Portofolio Publik (`/`) — *Luminous Aurora Glass & Modern Swiss Fintech*:**
   - **Floating Capsule Navbar:** Sakelar instan `ID | EN` dengan persistensi `localStorage`.
   - **Split Hero (HR 15-Second Scan):** Status ketersediaan magang, *positioning* bergradasi, potret *cutout* 3D kaca, dan *floating sparkline metric card* (`90%+ Event Satisfaction`) — **tanpa tombol unduh CV publik** demi privasi.
   - **The 4 Core Capability Pillars:** *Math (How I Think)* · *Storytelling (How I Communicate)* · *Leadership (How I Guide)* · *Teamwork (How I Execute)* + *Analytical Tech Stack*.
   - **Selected Case Studies & 4-Part HR Modal:** Bedah mendalam *01 Problem → 02 Math & Analytical Approach → 03 Teamwork & My Role → 04 Key Story & Impact*.
   - **Leadership, Public Voice & Verified Credentials:** Rekam jejak ber-*metric badge*, publikasi jurnalisme riset/AI, dan sertifikasi bertombol `Verify ↗`.
   - **Open Code & Data Lab:** Sinkronisasi otomatis repositori publik `github.com/nur-rohman2084` (menyaring otomatis repo kosong `size === 0` dan mendukung filter topik `portfolio`).
2. **Private PIN-Protected ATS CV Studio (`/cv-studio`):**
   - Dilindungi PIN sisi server (`POST /api/cv/unlock`) menggunakan `SHA-256` + `crypto.timingSafeEqual`, proteksi *brute-force rate limit* per IP, dan sesi cookie `HttpOnly; SameSite=Strict`.
   - Menyuntikkan `PRIVATE_PHONE_NUMBER` murni dari *Server Environment Variables* hanya setelah PIN terverifikasi (**0% terekspos di kode publik/GitHub**).
   - Mendukung **2 Bahasa (`ID` / `EN`)** × **3 Fokus Posisi (`All-Rounder`, `Data & Business Analyst`, `Leadership, Strategy & MT`)** + tombol **Sync Data Sekarang** (`POST /api/revalidate`) dan cetak PDF A4 **pas 1 halaman hitam-putih ramah mesin ATS**.

---

## 2. Panduan Environment Variables (Vercel & `.env.local`)

Tambahkan variabel berikut pada **Vercel Project → Settings → Environment Variables** (untuk *Production* & *Preview*) atau pada file lokal `.env.local`:

| Nama Variabel | Wajib? | Contoh / Nilai Produksi | Keterangan Keamanan |
| :--- | :---: | :--- | :--- |
| `GOOGLE_SHEETS_ID` | Ya | `1XcbqgZUQYXRgsNgDL3dRc75Ssisf4T_o5fbLhrfCLwI` | ID Spreadsheet 6-Tab `Rohman_Portfolio_CMS_Database` |
| `GITHUB_USERNAME` | Ya | `nur-rohman2084` | Akun GitHub sumber *Open Code & Data Lab* |
| `GITHUB_TOKEN` | Opsional | *(kosongkan atau isi classic/fine-grained read token)* | Menaikkan batas kuota GitHub API dari 60 ke 5.000 req/jam |
| `CV_ACCESS_PIN` | **Wajib** | *(PIN rahasia minimal 6 karakter)* | **JANGAN gunakan `NEXT_PUBLIC_`** — hanya dibaca di server |
| `PRIVATE_PHONE_NUMBER` | **Wajib** | `+62 8xx-xxxx-xxxx` | **JANGAN gunakan `NEXT_PUBLIC_`** — hanya tampil di `/cv-studio` setelah PIN benar |
| `PRIVATE_DOMICILE_ID` | Opsional | `Surakarta, Jawa Tengah` | Domisili pada header CV Bahasa Indonesia |
| `PRIVATE_DOMICILE_EN` | Opsional | `Surakarta, Central Java, Indonesia` | Domisili pada header CV Bahasa Inggris |

> **Penting:** Pastikan Spreadsheet Google Sheets (`Rohman_Portfolio_CMS_Database`) disetel ke **Share → Anyone with the link → Viewer** (atau **File → Share → Publish to web**) agar endpoint CSV server Next.js dapat membaca keenam tab secara langsung. Apabila Google Sheets sedang offline atau belum dipublikasikan, sistem otomatis jatuh dengan mulus ke data terkurasi di `src/data/fallback-seed.ts` tanpa error `500`.

---

## 3. Cara Mengelola Konten (< 2 Menit Tanpa Menyentuh Kode)

1. **Menambah Pengalaman / Proyek / Sertifikasi Baru:**
   - Buka Google Spreadsheet `Rohman_Portfolio_CMS_Database` (`Profile`, `Pillars_Skills`, `Case_Studies`, `Experiences`, `Stories_Publications`, `Certifications`).
   - Tambahkan baris baru dengan mengisi kolom `_id` dan `_en`, atur `show_in_web` (`TRUE`/`FALSE`), `show_in_cv` (`TRUE`/`FALSE`), dan `cv_track` (`all`, `data`, `business`, atau `leadership`).
   - Buka `/cv-studio`, masukkan PIN, lalu klik **Sync Data Sekarang** (atau tunggu maksimal 30 menit untuk pembaruan otomatis ISR).
2. **Menampilkan Repositori Baru di Seksi *Open Code & Data Lab*:**
   - Pada halaman repositori GitHub publik milikmu → klik ikon ⚙️ di samping **About** → tambahkan **Topics**: `portfolio` (tambahkan juga `portfolio-featured` jika ingin selalu tampil paling atas) serta isi **Description** singkat.

---

## 4. Pengembangan Lokal & Verifikasi Kualitas

```bash
# 1. Instalasi dependensi
npm install

# 2. Salin template environment lokal
cp .env.example .env.local

# 3. Jalankan server pengembangan
npm run dev

# 4. Verifikasi ketat TypeScript, ESLint, & Production Build
npm run typecheck
npm run lint
npm run build
```

---

## 5. Dokumen Spesifikasi Arsitektur

- [`PRD.md`](./PRD.md) — Visi produk, 4 Pilar Kapabilitas, & spesifikasi fitur
- [`DESIGN.md`](./DESIGN.md) — Sistem desain visual & standar cetak A4 1 halaman ATS
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — Arsitektur Next.js App Router, ISR, & isolasi keamanan PIN/WA
- [`SCHEMA.md`](./SCHEMA.md) — Kontrak skema 6 tab Google Sheets & GitHub REST API
- [`RULES.md`](./RULES.md) — Aturan copywriting HR (*Show, Don't Claim*) & perlindungan privasi
- [`PLAN.md`](./PLAN.md) — Checklist implementasi Phase 1 s/d Phase 6
