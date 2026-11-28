# Product Requirements Document (PRD)
**Project:** Mohamad Nur Rohman — Personal Branding Hub & Automated Career Engine (`rohman-portfolio`)  
**Owner:** Mohamad Nur Rohman (Mathematics, Universitas Sebelas Maret)  
**Target Launch:** Internship Recruitment Cycle 2026/2027  

---

## 1. Product Vision & Core Positioning

Membangun ekosistem portofolio web dwibahasa (`ID` / `EN`) dan mesin pembuat CV otomatis (*Single Source of Truth*) yang memposisikan **Mohamad Nur Rohman** sebagai talenta langka di persimpangan **ketajaman logika Matematika, *data storytelling*, kepemimpinan strategis, dan kolaborasi lintas disiplin**.

### Core Brand Statement
- **English:** *"Where Mathematical Logic Meets Clear Storytelling & Collaborative Leadership."*
- **Bahasa Indonesia:** *"Menjembatani Logika Matematika, Data Storytelling, dan Kepemimpinan Kolaboratif untuk Memecahkan Masalah Nyata."*

### Positioning Rule (HR 15-Second Principle)
- **Identitas Profesional:** Ditampilkan sejajar praktisi muda (*Analytical Problem-Solver · Data & Business Insights · Collaborative Leader*), **bukan** menuliskan *"Intern"* sebagai jabatan identitas.
- **Status Ketersediaan:** Ditampilkan melalui *status badge* eksplisit di bagian teratas:
  - EN: `Open for Internship: Data & Business Analytics · Product/Project Strategy · Management Trainee`
  - ID: `Terbuka untuk Magang: Data & Business Analytics · Strategi Produk/Proyek · Management Trainee`

---

## 2. Target Audience & User Personas

| Persona | Kebutuhan Utama | Target Waktu Pindai | Akses Fitur |
| :--- | :--- | :--- | :--- |
| **1. HR Recruiter (Primer)** | Memvalidasi kredibilitas kepemimpinan, komunikasi, latar pendidikan, dan kecocokan peran dengan cepat. | 15–30 detik | Halaman Publik (`ID`/`EN`), Kontak Email & LinkedIn |
| **2. Hiring Manager / Lead Data & Bisnis (Primer)** | Memeriksa cara berpikir (*Problem → Approach → Teamwork → Insight*), kualitas visualisasi dashboard, dan bukti repositori kode asli di GitHub. | 2–5 menit | Studi Kasus Mendalam, Demo Interaktif, Live GitHub Lab |
| **3. Kolaborator Riset & Komunitas (Sekunder)** | Membaca tulisan jurnalisme riset, advokasi etika AI, dan rekam jejak organisasi. | 1–3 menit | Bagian *Stories & Publications*, Sosial Media |
| **4. Pemilik — Mohamad Nur Rohman (Privat)** | Menambah pengalaman/proyek baru sekali saja lewat HP (Google Sheets / `git push`) dan mencetak PDF CV ATS 1 halaman kapan saja tanpa edit manual. | < 2 menit per update | Halaman Privat `/cv-studio` (Terkunci PIN Server) |

---

## 3. The 4 Core Capability Pillars

Seluruh narasi dan pengelompokan bukti karya di website wajib berporos pada **4 Pilar Identitas Kerja** berikut:

1. **Math (*How I Think* — Cara Berpikir)**
   - Membedah masalah kompleks secara sistematis, kuantitatif, dan terukur (*PDE Modeling, Numerical Methods, Statistical Testing, Star-Schema Data Modeling*).
2. **Storytelling (*How I Communicate* — Cara Menyampaikan)**
   - Mengubah angka mentah, riset sumber primer, dan isu teknologi/AI menjadi dashboard interaktif, artikel jurnalistik, serta presentasi yang mudah dipahami non-teknis (*Google Student Ambassador, Redaksi Riset LPM Kentingan, Power BI & Streamlit*).
3. **Leadership (*How I Guide* — Cara Mengarahkan)**
   - Mengarahkan visi program, mengelola anggaran (RAB) & mitigasi risiko, serta memimpin pengambilan keputusan berbasis evaluasi data (*Head of Division Novo Club Batch 4, 3x Koordinator dengan 90% tingkat kepuasan peserta*).
4. **Teamwork (*How I Execute* — Cara Berkolaborasi)**
   - Menjembatani kolaborasi lintas fungsi (teknis, bisnis, redaksi, kreatif) hingga menghasilkan produk/solusi nyata (*Team-Based Projects, Saku Sehat PRD, Archive Academy, Koordinasi 20+ staf lintas divisi*).

---

## 4. Functional Requirements

### FR-01: Sistem Dwibahasa Instan (`ID` | `EN` Toggle)
- Pengunjung dapat mengganti bahasa seluruh antarmuka dan konten antara **Bahasa Indonesia (`ID`)** dan **English (`EN`)** melalui tombol di *Navbar*.
- Pilihan bahasa tersimpan di `localStorage` dan langsung mengganti teks tanpa me-*reload* halaman penuh.

### FR-02: Otomasi Konten via Google Sheets (*Headless CMS*)
- Seluruh konten teks profil, 4 pilar, studi kasus unggulan, pengalaman kepemimpinan, publikasi cerita, dan sertifikasi ditarik otomatis dari **1 file Google Sheets (6 Tab)**.
- Pemilik cukup menambah/mengubah baris di Google Sheets dari HP atau laptop tanpa perlu mengubah kode website.

### FR-03: Otomasi Proyek Koding via GitHub API
- Website secara otomatis menarik daftar repositori publik dari `github.com/nur-rohman2084` yang memiliki **GitHub Topic `portfolio`**.
- Menampilkan nama proyek, deskripsi bersih, bahasa pemrograman utama, topik, tanggal pembaruan terakhir, tautan kode sumber, dan tautan *live demo* (jika `homepage` terisi).

### FR-04: Struktur Halaman Publik (`/`)
1. **Sticky Navbar:** Nama merek diri, tautan navigasi cepat, sakelar bahasa `ID | EN`, dan tombol CTA `Hubungi Saya / Let's Connect` *(tanpa tombol unduh CV publik)*.
2. **Hero Section:** Badge status magang, *Core Brand Statement*, ringkasan profil singkat, **3 Kredensial Utama** (*Mathematics @ UNS · Google Student Ambassador 2025 · Head of Division @ Novo Club*), serta tombol menuju *Selected Case Studies* dan kontak *Email / LinkedIn*.
3. **Section 1 — How I Work (The 4 Pillars):** Empat kartu interaktif yang memetakan *Math, Storytelling, Leadership,* dan *Teamwork* beserta indikator keahlian dan bukti utamanya.
4. **Section 2 — Selected Case Studies & Collaborative Projects:** Menampilkan 4–5 proyek terkurasi dengan struktur wajib:
   - *Problem (Masalah)*
   - *Analytical / Mathematical Approach (Pendekatan Logika & Metode)*
   - *Teamwork & My Role (Peran Spesifik & Kolaborasi Tim)*
   - *Key Story & Impact (Temuan Utama / Rekomendasi Bisnis)*
5. **Section 3 — Leadership, Teamwork & Public Storytelling:**
   - Rekam jejak kepemimpinan terkurasi (4–5 peran paling berdampak tinggi lengkap dengan *metric badge* seperti `90% Satisfaction`, `100+ Submissions`, `20+ Cross-Div Team`).
   - Kartu bacaan/karya komunikasi publik (*Riset LPM Kentingan, Kampanye Etika AI Google Student Ambassador, Infografis Data*).
6. **Section 4 — Verified Licenses & Certifications:** Daftar ringkas sertifikasi kompetensi terkurasi (gaya profesional LinkedIn) lengkap dengan tombol kecil `Verify Credential ↗` *(bukan galeri gambar sertifikat penuh)*.
7. **Section 5 — Open Code & Data Lab (Live from GitHub):** Grid repositori teknis yang tersinkronisasi otomatis dari GitHub API.
8. **Footer & Direct Contact:** Tautan langsung ke Email (`nurrhmn2084@gmail.com`), LinkedIn (`linkedin.com/in/nurrohman2084`), GitHub (`github.com/nur-rohman2084`), dan ikon akses pemilik menuju `/cv-studio`.

### FR-05: Private PIN-Protected ATS CV Studio (`/cv-studio`)
- **Akses Privat:** Hanya dapat dibuka oleh pemilik menggunakan **PIN Rahasia** yang diverifikasi di sisi server (`/api/cv/unlock`).
- **Kontrol Kustomisasi Instan:**
  - Pilihan Bahasa CV: `Bahasa Indonesia` atau `English`.
  - Pilihan Fokus Lamaran (*CV Track*):
    1. `All-Rounder` *(Kombinasi seimbang Math, Data, Leadership & Storytelling)*
    2. `Data & Business Analyst` *(Memprioritaskan proyek BI, Python, Streamlit, Pemodelan, & Riset)*
    3. `Leadership, Strategy & MT` *(Memprioritaskan Novo Club, Google Student Ambassador, Koordinator, & Business Case)*
- **Output PDF ATS 1 Halaman:** Menghasilkan dokumen CV hitam-putih standar rekruter multinasional (teks asli dapat diseleksi mesin ATS, 1 halaman presisi A4, mencantumkan nomor telepon pribadi yang diambil aman dari server, bebas salah ketik).
- **Tombol Sinkronisasi Paksa (*Sync Now*):** Memungkinkan pemilik menyegarkan *cache* Google Sheets & GitHub seketika setelah mengedit data.

---

## 5. Non-Functional Requirements & Success Metrics

- **Privasi Ketat:** Nomor WhatsApp pribadi dan PIN akses **0% terekspos** di kode *frontend* maupun ke pengunjung publik.
- **Performa & Keandalan:** Skor *Lighthouse Performance & SEO* ≥ 90; tetap berjalan normal menggunakan *Fallback Seed Data* apabila API Google Sheets atau GitHub sedang mengalami gangguan.
- **Kemudahan Pemeliharaan:** Menambah 1 pengalaman atau sertifikat baru hingga tampil di Web dan CV membutuhkan waktu **kurang dari 2 menit** tanpa menyentuh kode sumber.
