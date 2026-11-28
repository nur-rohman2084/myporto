# Design System & UI/UX Specification (`DESIGN.md`)

**Project:** Mohamad Nur Rohman — Personal Branding Hub & Automated Career Engine (`rohman-portfolio`)  
**Visual Direction:** *Luminous Soft-Glassmorphism & Analytical Clarity*  
**Primary Reference:** Clean Modern Glass Portfolio Layout (Split Hero + Floating Metric Cards + 4-Pillar Glass Grid + Numbered Process Flow)  

---

## 1. Filosofi Desain & Prinsip Keterbacaan HR

Desain antarmuka **`rohman-portfolio`** menggabungkan kesan **cerdas, bersih, modern, dan hangat** melalui permukaan kaca lembut (*soft frosted glass*) di atas kanvas terang beraksen *periwinkle-lavender* halus.

### 4 Prinsip Utama UI/UX:
1. **Lolos Tes 15 Detik HR (*Zero Visual Clutter*):** Mata rekruter harus langsung menangkap **Nama → Positioning Bergradasi → Kredensial Utama (UNS, Google, Novo Club) → 4 Pilar Kemampuan** tanpa terhalang objek 3D besar atau teks miring.
2. **Data-Driven Micro-Visuals:** Menggunakan kartu metrik kecil melayang (*floating sparkline & stat cards*) untuk membuktikan karakter *Math & Data Storytelling* secara visual sejak detik pertama.
3. **Konsistensi Kaca Lembut (*Soft Glassmorphism*):** Menggunakan latar belakang putih semi-transparan (`bg-white/75`), garis tepi putih tegas (`border-white/85`), dan bayangan tipis berwarna indigo pucat—memberikan kedalaman elegan tanpa menurunkan kontras teks.
4. **Pemisahan Tegas Web vs Cetak ATS:** Halaman publik tampil modern dengan *soft-glassmorphism*, sedangkan lembar kerja CV di `/cv-studio` menggunakan **tipografi hitam-putih murni tanpa efek kaca/bayangan** saat dicetak agar 100% terbaca mesin ATS.

---

## 2. Sistem Warna (*Color Tokens*)

### A. Kanvas & Efek Cahaya Latar (*Ambient Mesh*)
Gunakan kombinasi warna dasar terang dengan pendaran gradien radial CSS lembut (tanpa gambar berat atau objek bola 3D yang mengganggu fokus teks):

| Token | Nilai Hex / CSS | Penggunaan |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F4F6FC` | Warna dasar halaman utama (*Soft Pearl Mist*) |
| `--bg-section-alt` | `rgba(255, 255, 255, 0.45)` | Pembatas halus antar seksi |
| `--glow-indigo` | `#E0E7FF` (`blur: 100px`, `opacity: 0.6`) | Pendaran cahaya lembut di belakang Hero kanan & Selected Work |
| `--glow-violet` | `#EDE9FE` (`blur: 120px`, `opacity: 0.5`) | Pendaran lembut di area 4 Pilar & Footer |
| `--glow-sky` | `#E0F2FE` (`blur: 96px`, `opacity: 0.4`) | Aksen segar halus di sisi kiri tengah halaman |

### B. Permukaan Kartu Kaca (*Glass Surfaces*)
| Token | Kelas Tailwind Setara | Penggunaan |
| :--- | :--- | :--- |
| **Glass Card Primary** | `bg-white/75 backdrop-blur-xl border border-white/90` | Kartu 4 Pilar, Kartu Case Study, Kartu Kepemimpinan, Kartu GitHub |
| **Glass Card Elevated** | `bg-white/90 backdrop-blur-2xl border border-white shadow-lg` | Floating Metric Badge di Hero, Navbar Sticky, Modal Studi Kasus |
| **Subtle Inner Stage** | `bg-gradient-to-br from-indigo-50/80 via-slate-50 to-purple-50/70` | Kotak pembungkus *preview* gambar/dashboard di dalam kartu proyek |

### C. Tipografi & Aksen Merek
| Token | Nilai | Penggunaan |
| :--- | :--- | :--- |
| **Text Primary** | `#0F172A` *(Slate 900)* | Nama utama, judul seksi, judul kartu (kontras tinggi WCAG AAA) |
| **Text Secondary** | `#475569` *(Slate 600)* | Paragraf deskripsi, narasi studi kasus, poin pencapaian |
| **Text Muted** | `#64748B` *(Slate 500)* | Tanggal periode, keterangan sekunder, catatan kaki |
| **Overline Accent** | `#6366F1` *(Indigo 500)* | Label kecil huruf kapital di atas judul seksi (contoh: `WHAT I DO`, `FEATURED WORK`) |
| **Brand Text Gradient** | `linear-gradient(90deg, #6366F1 0%, #8B5CF6 55%, #60A5FA 100%)` | Sub-judul positioning utama di Hero (*Analytical Leader & Data Storyteller*) |
| **Primary CTA Pill** | `#0B0F19` → Hover `#1E293B` (Teks `#FFFFFF`) | Tombol aksi utama (`Explore My Work ↗`, `Send Email ↗`) |
| **Secondary Pill** | `#FFFFFF` + Border `#E2E8F0` → Hover `#F8FAFC` | Tombol sekunder (`Connect on LinkedIn ↗`, Sakelar Bahasa `ID \| EN`) |
| **Availability Dot** | `#10B981` *(Emerald 500)* | Indikator status aktif terbuka untuk *Internship* |

### D. Warna Ikon 4 Pilar (*Pastel Squircle Badges*)
Setiap pilar memiliki identitas warna pastel lembut yang serasi di atas kartu kaca putih:
1. **Math (*How I Think*):** Background `#EEF2FF` · Ikon `#4F46E5` *(Indigo)*
2. **Storytelling (*How I Communicate*):** Background `#FFF7ED` · Ikon `#EA580C` *(Warm Amber)*
3. **Leadership (*How I Guide*):** Background `#F5F3FF` · Ikon `#7C3AED` *(Royal Violet)*
4. **Teamwork (*How I Execute*):** Background `#ECFEFF` · Ikon `#0891B2` *(Ocean Teal)*

---

## 3. Sistem Tipografi

Menggunakan kombinasi 2 keluarga huruf melalui `next/font/google` agar ringan dan tajam:

1. **Font Utama UI & Heading:** **`Plus Jakarta Sans`** (`400`, `500`, `600`, `700`, `800`)
   - Karakter geometris modern, bersih, dan sangat mirip proporsi huruf pada referensi utama.
2. **Font Angka, Metrik & Kode:** **`JetBrains Mono`** (`500`, `600`)
   - Digunakan khusus untuk nomor langkah (`01`–`04`), metrik dampak (`90%`, `100+`, `20+`), tag bahasa pemrograman GitHub, serta badge status.

### Skala Ukuran Huruf (*Type Scale*)
| Elemen | Kelas Tailwind | Berat & Spasi |
| :--- | :--- | :--- |
| **Section Overline** | `text-xs uppercase tracking-[0.18em]` | `font-semibold text-indigo-500` |
| **Hero Name (`H1`)** | `text-4xl sm:text-5xl lg:text-6xl` | `font-extrabold tracking-tight text-slate-900` |
| **Hero Brand Role** | `text-2xl sm:text-3xl lg:text-4xl` | `font-bold bg-clip-text text-transparent` *(Brand Gradient)* |
| **Section Title (`H2`)** | `text-2xl sm:text-3xl` | `font-bold tracking-tight text-slate-900` |
| **Card Title (`H3`)** | `text-lg sm:text-xl` | `font-semibold text-slate-900` |
| **Body Copy** | `text-sm sm:text-base leading-relaxed` | `font-normal text-slate-600` |
| **Metric Highlight** | `text-2xl sm:text-3xl font-mono` | `font-bold text-slate-900` |

---

## 4. Bentuk, Jarak & Bayangan (*Shape, Spacing & Elevation*)

- **Lebar Kontainer Utama:** `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8` (`1152px`) — menjaga baris teks tetap rapat, proporsional, dan tidak terlalu melebar di layar monitor besar.
- **Jarak Vertikal Antar Seksi:** `py-14 sm:py-20` dengan pemisah halus atau ruang kosong bersih.
- **Sudut Lengkung (*Border Radius*):**
  - Kartu utama & bingkai foto Hero: `rounded-3xl` (`24px`)
  - Kotak ikon pilar, tile *tech stack*, & kartu metrik kecil: `rounded-2xl` (`16px`)
  - Navbar mengambang, badge status, & seluruh tombol CTA: `rounded-full` (`9999px`)
- **Bayangan Kaca (*Soft Ambient Shadow*):**
  ```css
  box-shadow: 0 12px 36px -12px rgba(99, 102, 241, 0.09),
              0 4px 14px -4px rgba(15, 23, 42, 0.04);
  ```

---

## 5. Spesifikasi Tata Letak Per Seksi (Halaman Publik `/`)

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ [MR] Mohamad Nur Rohman    Home · Pillars · Work · Leadership   [ID|EN] [Let's Talk ↗] │
├──────────────────────────────────────────────────────────────────────────┤
│ ● Open for Data, Business & Strategy Internships       ┌──────────────┐ │
│ HELLO, I'M                                             │              │ │
│ Mohamad Nur Rohman                                     │  Foto Profil │ │
│ Analytical Leader & Data Storyteller (Gradient)        │  + Bingkai   │ │
│ Menjembatani logika Matematika, data storytelling...   │  Kaca Halus  │ │
│ [ Explore My Work ↗ ]  [ LinkedIn ↗ ]                  └──────┬───────┘ │
│ Ecosystem: UNS · Google Student Ambassador · Novo Club        │ +90% 📈 │
├──────────────────────────────────────────────────────────────────────────┤
│ ABOUT ME — Structured Logic, Empathetic Execution  │  [4+] [20+] [100+] │
├──────────────────────────────────────────────────────────────────────────┤
│ HOW I WORK (THE 4 PILLARS)                                               │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│ │ [∑] Math     │ │ [✦] Story    │ │ [⚑] Leader   │ │ [◈] Teamwork │     │
│ │ How I Think ↗│ │ Communicate ↗│ │ How I Guide ↗│ │ Execute    ↗ │     │
│ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘     │
├──────────────────────────────────────────────────────────────────────────┤
│ TOOLS & ANALYTICAL STACK                                                 │
│ [Python]  [Power BI]  [Streamlit]  [Excel]  [SPSS]  [LaTeX]  [GitHub]   │
├──────────────────────────────────────────────────────────────────────────┤
│ SELECTED CASE STUDIES & COLLABORATIVE WORK              [GitHub Lab ↗]   │
│ ┌────────────────────┐  ┌────────────────────┐  ┌────────────────────┐  │
│ │ Preview Dashboard  │  │ Preview Peta IPM   │  │ Preview Simulasi   │  │
│ │ Visbi Marketing BI │  │ Klasterisasi IPM   │  │ Karhutla RDA Model │  │
│ └────────────────────┘  └────────────────────┘  └────────────────────┘  │
├──────────────────────────────────────────────────────────────────────────┤
│ MY ANALYTICAL & COLLABORATIVE PROCESS                                    │
│ [01 Frame Issue] ──► [02 Math & Data] ──► [03 Team Sync] ──► [04 Story]  │
├──────────────────────────────────────────────────────────────────────────┤
│ LEADERSHIP, PUBLIC VOICE & VERIFIED CERTIFICATIONS                       │
│ (2-Column Bento: Track Record Kepemimpinan  │  Tulisan Riset & Lisensi)  │
├──────────────────────────────────────────────────────────────────────────┤
│ OPEN CODE & DATA LAB (Auto-Synced from GitHub 'portfolio' Topic)         │
├──────────────────────────────────────────────────────────────────────────┤
│ LET'S CONNECT — Email · LinkedIn · GitHub · Surakarta, ID        [🔒]   │
└──────────────────────────────────────────────────────────────────────────┘
```

### Detail Komponen Penting:

1. **Floating Glass Navbar:**
   - Posisi `sticky top-4 z-50` berbentuk kapsul kaca (`rounded-full bg-white/80 backdrop-blur-md`).
   - Kiri: Monogram logo lingkaran hitam `MR` + Nama & sub-label singkat.
   - Tengah (Desktop): Tautan jangkar mulus (`About`, `Pillars`, `Case Studies`, `Leadership`, `Code Lab`).
   - Kanan: Sakelar kapsul **`ID | EN`** (status bahasa aktif berlatar hitam/indigo lembut) + tombol kapsul `Let's Talk ↗`.

2. **Hero Section (2 Kolom Asimetris 7:5):**
   - **Sisi Kiri:** Badge hijau `Open for Internship`, sapaan `HELLO, I'M / HALO, SAYA`, Nama tebal, Headline bergradasi, deskripsi 2 kalimat, 2 tombol kapsul (*tanpa tombol Download CV publik!*), diikuti baris kredensial monokrom elegan: **Universitas Sebelas Maret · Google Developers · Novo Club · LPM Kentingan**.
   - **Sisi Kanan:** Foto potret rapi di atas bingkai persegi panjang bersudut tumpul yang dimiringkan tipis (`rotate-3 bg-white/50 border border-white`), dilengkapi **2 Kartu Data Melayang**:
     - Pojok kanan atas: Badge angka (`4 Core Pillars` atau `GSA '25`).
     - Pojok kanan bawah: Kartu mini grafik garis SVG (*sparkline*) bertuliskan `Event Satisfaction · 90%+` (mengadopsi persis kartu `+120%` pada gambar referensi!).

3. **About & Quick Metrics Strip:**
   - Sisi kiri memuat judul *About Me* (*"Thinking in Equations, Leading with Empathy"* / *"Berpikir Terstruktur dengan Logika, Bergerak Bersama Tim"*) beserta 3 kotak statistik sejajar (`90% Satisfaction Rate`, `100+ Data/Works Curated`, `20+ Cross-Div Team Led`). Sisi kanan memuat narasi ringkas perjalanan dari Matematika UNS ke dunia analisis data, jurnalisme riset, dan kepemimpinan.

4. **The 4 Core Pillars Grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`):**
   - Empat kartu kaca setinggi seragam. Masing-masing memiliki ikon pastel di pojok kiri atas, judul pilar, sub-peran (*How I Think / Communicate / Guide / Execute*), daftar singkat kemampuan, dan panah kecil `↗` di kanan bawah.

5. **Selected Case Studies & Modal Detail:**
   - Grid 3 kolom kartu proyek utama (dapat difilter ringan atau dibuka semua).
   - Bagian atas kartu menampilkan *stage* visual berlatar pastel bersih berisi tangkapan layar dashboard Power BI / peta Streamlit / grafik simulasi PDE.
   - Saat kartu diklik, terbuka **Slide-over / Modal Kaca Bersih** yang menampilkan struktur HR lengkap:
     - **01 Problem** · **02 Math & Analytical Method** · **03 Teamwork & My Role** · **04 Key Story & Impact**, ditambah tombol `Live Demo ↗` / `GitHub Repo ↗`.

6. **4-Step Process Row (*My Process*):**
   - Empat kartu bernomor besar transparan (`01`, `02`, `03`, `04`) yang dihubungkan garis panah tipis horizontal di desktop (dan vertikal di layar HP), menjelaskan alur kerja dari perumusan masalah hingga penyampaian cerita rekomendasi.

7. **Leadership, Public Storytelling & Verified Certifications *(Adaptasi Pengganti Testimoni)*:**
   - **Kolom Kiri (Leadership & Collaboration):** Kartu peran terpilih (*Google Student Ambassador, Head of Division Novo Club, Staff Redaksi Riset LPM Kentingan, 3x Koordinator*) lengkap dengan badge metrik dampak.
   - **Kolom Kanan Atas (Stories & Publications):** Daftar artikel jurnalisme riset, esai analitis, dan materi etika AI.
   - **Kolom Kanan Bawah (Verified Certifications):** Baris sertifikasi kompetensi terkurasi yang ringkas dengan nama penerbit, tahun, tag keahlian, dan tombol `Verify ↗` *(tanpa memajang foto sertifikat penuh)*.

8. **Open Code & Data Lab (GitHub API Auto-Sync):**
   - Kartu kaca kompak menampilkan repositori publik bertopik `portfolio` dari akun `nur-rohman2084` (lengkap dengan indikator warna bahasa pemrograman Python/Jupyter/TypeScript, deskripsi, dan tanggal update otomatis).

9. **Clean Contact Section (Tanpa Ekspos Nomor HP):**
   - Mengadaptasi tata letak bawah pada referensi menjadi 2 kolom bersih: ajakan kolaborasi/diskusi magang di kiri (Email, LinkedIn, GitHub, lokasi `Surakarta, Jawa Tengah` — **tanpa nomor telepon**) serta kartu aksi cepat kirim email di kanan. Di baris hak cipta paling bawah terdapat ikon gembok kecil (`🔒`) menuju `/cv-studio`.

---

## 6. Desain Khusus Halaman Privat `/cv-studio` & Standar Cetak ATS

1. **Tampilan Layar Kunci PIN (`PinGate`):**
   - Kartu kaca terpusat (`max-w-md`) senada dengan tema website publik, meminta PIN pemilik dengan umpan balik jelas.
2. **Tampilan Ruang Kontrol (`CvControlBar` — Hanya di Layar, Hilang Saat Print):**
   - Bar kontrol mengambang di bagian atas (`print:hidden`) berisi:
     - Pemilih Bahasa: `Indonesia` | `English`
     - Pemilih Fokus Posisi: `All-Rounder` | `Data & Business Analyst` | `Leadership, Strategy & MT`
     - Tombol `Sync Google Sheets Sekarang` + Tombol utama `Cetak / Simpan PDF`.
3. **Lembar Pratinjau & Cetak CV (`AtsCvDocument`):**
   - Berbentuk kertas putih murni rasio A4 (`210mm × 297mm`) di tengah layar.
   - **Aturan Ketat `@media print`:**
     - Warna teks `#000000`, latar `#FFFFFF`, seluruh efek `backdrop-blur`, gradien, dan bayangan dimatikan total.
     - Margin cetak `12mm 14mm`, ukuran font isi `9.5pt–10pt` (`Inter` / `Arial` / `Plus Jakarta Sans`), spasi baris padat namun lega agar **selalu pas 1 halaman penuh**.
     - Satu kolom linier dari atas ke bawah: **Nama & Kontak Lengkap (dengan Nomor WA dari server) → Summary → Pendidikan → Kepemimpinan & Pengalaman Terpilih → Proyek Analitis Terpilih → Keahlian & Sertifikasi**.

---

## 7. Aturan Interaksi, Responsivitas & Performa

- **Interaksi Mikro (*Micro-interactions*):**
  - Kartu kaca terangkat halus saat disentuh kursor (`hover:-translate-y-1 transition-all duration-200`) dengan garis tepi sedikit lebih terang.
  - **Dilarang** menggunakan efek kartu miring 3D permanen (*3D perspective tilt*) yang menyulitkan pembacaan teks.
- **Responsif Mobile-First (Penting karena banyak HR membuka link dari HP):**
  - `< 640px` (HP): Hero tersusun vertikal (teks utama dulu atau foto ringkas proporsional, tombol CTA lebar penuh mudah ditekan ibu jari), 4 Pilar menjadi 1 kolom/2 kolom padat, alur proses `01–04` tersusun vertikal rapi.
  - `768px–1024px` (Tablet): Grid 4 Pilar menjadi `2×2`, Kartu Proyek menjadi 2 kolom.
  - `> 1024px` (Desktop): Tata letak penuh sesuai diagram di atas.
- **Aksesibilitas:** Semua tombol ikon memiliki `aria-label`, kontras teks utama di atas kartu putih ≥ `12:1`, serta menghormati pengaturan `prefers-reduced-motion`.
