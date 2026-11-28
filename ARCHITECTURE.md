# System & Technical Architecture (`ARCHITECTURE.md`)

Dokumen ini mendefinisikan arsitektur teknis, pemilihan teknologi, alur sinkronisasi data otomatis, dan batas keamanan privasi untuk proyek **`rohman-portfolio`**.

---

## 1. Technology Stack

| Lapisan | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework Utama** | **Next.js 15+ (App Router, TypeScript)** | Mendukung *Incremental Static Regeneration (ISR)* untuk caching data cepat sekaligus *Server API Routes* bawaan untuk menyembunyikan PIN CV & nomor telepon pribadi di sisi server. |
| **Styling & UI** | **Tailwind CSS** | Implementasi desain *Luminous Soft-Glassmorphism* (sesuai `DESIGN.md`), responsif penuh di HP maupun desktop, serta aturan cetak `@media print` presisi untuk CV ATS. |
| **Tipografi** | **Google Fonts (`next/font`)** | Kombinasi modern bersih sesuai `DESIGN.md`: *Plus Jakarta Sans* (antarmuka utama & heading tegas) dan *JetBrains Mono* (metrik, nomor proses, & tag teknis). |
| **Validasi Data** | **Zod** | Memvalidasi setiap baris dari Google Sheets & respons GitHub API agar salah ketik pada sel spreadsheet tidak pernah membuat website *crash*. |
| **CMS Konten & CV** | **Google Sheets (6 Tab)** | Gratis selamanya, dapat diedit langsung dari aplikasi HP, mendukung rumus `GOOGLETRANSLATE` otomatis untuk kolom dwibahasa. |
| **Sumber Kode Dinamis** | **GitHub REST API v3** | Menarik metadata repositori `nur-rohman2084` secara otomatis berdasarkan topik `portfolio`. |
| **Cloud Hosting & CI/CD** | **Vercel + GitHub** | Setiap `git push` ke repositori GitHub otomatis ter-*deploy* ke Vercel lengkap dengan penyimpanan *Environment Variables* terenkripsi. |

---

## 2. High-Level System Flow

```mermaid
flowchart TD
    subgraph Cloud_Sources["Single Source of Truth (Cloud)"]
        GS["Google Sheets (6 Tab Content & CV Flags)"]
        GH["GitHub API (users/nur-rohman2084/repos)"]
        ENV["Vercel Server Env Vars (CV_ACCESS_PIN, PRIVATE_PHONE_NUMBER)"]
    end

    subgraph Next_Server["Next.js Server Layer (Vercel)"]
        SYNC["Data Aggregator & Zod Validator (ISR 30m Cache + Fallback Seed)"]
        AUTH["POST /api/cv/unlock (Timing-Safe PIN Check + Rate Limit)"]
        REVAL["POST /api/revalidate (Instant Cache Purge)"]
    end

    subgraph Client_Views["User Interfaces"]
        PUB["Public Portfolio '/' (Bilingual ID/EN, Editorial Showcase, Email/LinkedIn CTA)"]
        PRIV["Private CV Studio '/cv-studio' (Track Filter, Bilingual Toggle, 1-Page ATS PDF Print)"]
    end

    GS --> SYNC
    GH --> SYNC
    SYNC --> PUB
    ENV --> AUTH
    SYNC --> AUTH
    AUTH --> PRIV
    PRIV --> REVAL
    REVAL --> SYNC
```

---

## 3. Data Fetching, Caching & Resilience Strategy

1. **Google Sheets Ingestion (`src/lib/sheets/`):**
   - Membaca ke-6 tab Google Spreadsheet menggunakan endpoint ekspor CSV/JSON per tab (`gviz/tq?tqx=out:csv&sheet=<TabName>`) atau Google Sheets API v4 (Read-Only API Key / Service Account).
   - Setiap tab dipetakan oleh parser bertipe kuat (`Zod`) dengan *graceful row skipping*: jika ada 1 baris sedang diketik setengah jalan di HP dan belum lengkap, baris tersebut dilewati dengan aman tanpa merusak halaman.
2. **GitHub Repository Ingestion (`src/lib/github/`):**
   - Memanggil `https://api.github.com/users/nur-rohman2084/repos?per_page=100&sort=updated` di sisi server (dengan opsional `GITHUB_TOKEN` di env jika ingin batas kuota hingga 5.000 req/jam).
   - Menyaring hanya repositori dengan `fork === false`, `size > 0`, dan `topics.includes('portfolio')`.
3. **Caching & Instant Refresh:**
   - Secara bawaan, halaman publik menggunakan **ISR (`revalidate = 1800` detik / 30 menit)** sehingga halaman terbuka instan (< 200 ms) bagi HR dan hemat kuota API.
   - Ketika pemilik selesai mengedit Google Sheets dan ingin melihat hasilnya detik itu juga (misal sebelum melamar magang), tombol **`Sync Data Sekarang`** di dalam `/cv-studio` memanggil `revalidateTag('portfolio-data')` untuk memperbarui Website dan CV secara instan.
4. **Zero-Downtime Fallback (`src/data/fallback-seed.ts`):**
   - Menyimpan salinan data awal yang sudah terkurasi penuh (ID & EN). Jika jaringan ke Google atau GitHub gagal saat *build* atau *runtime*, sistem otomatis memakai data cadangan ini.

---

## 4. Security & Privacy Architecture (`/cv-studio`)

Karena CV pribadi memuat **Nomor WhatsApp Pribadi** dan hanya boleh diunduh oleh pemilik:

1. **Isolasi Data Sensitif:**
   - Nomor WhatsApp (`PRIVATE_PHONE_NUMBER`) dan PIN (`CV_ACCESS_PIN`) **hanya** dibaca di *Server Route* (`process.env`), **tidak pernah** diberi awalan `NEXT_PUBLIC_`, dan **tidak pernah** ditaruh di Google Sheets publik.
2. **Alur Buka Kunci (`POST /api/cv/unlock`):**
   - Pemilik memasukkan PIN di halaman `/cv-studio`.
   - Server membandingkan PIN menggunakan `crypto.timingSafeEqual` untuk mencegah *timing attack* serta membatasi percobaan gagal (*rate limit* per IP).
   - Jika PIN valid, server mengembalikan *payload* khusus CV (termasuk kontak telepon pribadi dan seluruh item bertanda `show_in_cv = true`) serta menyetel *cookie* sesi sementara `HttpOnly; Secure; SameSite=Strict`.
3. **Pencetakan PDF ATS Murni:**
   - Dokumen CV dirender menggunakan DOM semantik murni (`<h1>`, `<h2>`, `<p>`, `<ul>`, `<li>`) dengan *stylesheet* cetak khusus A4 (`@page { size: A4; margin: 12mm 14mm; }`) sehingga saat dicetak ke PDF (`window.print()`), hasilnya **100% teks vektor yang terbaca mesin ATS** (bukan gambar kanvas buram).

---

## 5. Folder & Module Structure

Lingkungan pengembangan wajib diletakkan **di luar folder OneDrive** (misal `C:\Users\Lenovo\.gemini\antigravity\scratch\rohman-portfolio`) dan disinkronkan ke cloud melalui GitHub:

```text
rohman-portfolio/
├── PRD.md                        # Spesifikasi produk & positioning HR
├── DESIGN.md                     # Sistem desain visual, warna glassmorphism, & layout UI/CV
├── ARCHITECTURE.md               # Arsitektur teknis & keamanan sistem
├── SCHEMA.md                     # Kontrak skema 6 tab Google Sheets & GitHub API
├── RULES.md                      # Aturan kode, privasi, copywriting HR, & desain
├── PLAN.md                       # Peta jalan implementasi bertahap
├── .env.example                  # Template variabel lingkungan (tanpa nilai rahasia)
├── public/
│   └── images/                   # Foto profil resmi & thumbnail proyek lokal
└── src/
    ├── app/
    │   ├── layout.tsx            # Root layout, font editorial, metadata SEO
    │   ├── page.tsx              # Halaman portofolio publik (Server Component)
    │   ├── cv-studio/
    │   │   └── page.tsx          # Antarmuka generator CV ATS privat ber-PIN
    │   └── api/
    │       ├── cv/unlock/route.ts    # Endpoint verifikasi PIN & injeksi kontak privat
    │       └── revalidate/route.ts   # Endpoint penyegaran instan cache Sheets & GitHub
    ├── components/
    │   ├── layout/               # Navbar (ID/EN switch) & Footer
    │   ├── sections/             # Hero, FourPillars, CaseStudies, Leadership, Certifications, GitHubLab
    │   └── cv/                   # PinGate, CvControlBar, AtsCvDocument (1-Page A4)
    ├── context/
    │   └── LanguageContext.tsx   # State dwibahasa ('id' | 'en')
    ├── data/
    │   └── fallback-seed.ts      # Data awal terkurasi dari CV & 28 proyek Rohman
    ├── lib/
    │   ├── sheets.ts             # Fetcher & parser CSV/JSON 6 tab Google Sheets
    │   ├── github.ts             # Fetcher & filter repositori GitHub API
    │   └── cv-filter.ts          # Logika pemilih & pembatas item CV 1 halaman per cv_track
    └── types/
        └── portfolio.ts          # Definisi tipe TypeScript & skema validasi Zod
```

---

## 6. Environment Variables Specification (`.env.example`)

```ini
# Sumber Data Publik
GOOGLE_SHEETS_ID="isi_id_spreadsheet_6_tab"
GITHUB_USERNAME="nur-rohman2084"
GITHUB_TOKEN="" # Opsional: menaikkan kuota GitHub API di server

# Rahasia Privat Pemilik (JANGAN gunakan awalan NEXT_PUBLIC_)
CV_ACCESS_PIN="isi_pin_rahasia_minimal_6_karakter"
PRIVATE_PHONE_NUMBER="+62..."
PRIVATE_DOMICILE_ID="Surakarta, Jawa Tengah"
PRIVATE_DOMICILE_EN="Surakarta, Central Java, Indonesia"
```
