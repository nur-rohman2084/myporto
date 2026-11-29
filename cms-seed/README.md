# Rohman Portfolio — Headless CMS Seed & Backup (`cms-seed/`)

Folder ini menyimpan cadangan siap pakai (*ready-to-use backup*) dan generator untuk basis data tunggal **Google Sheets 6 Tab** sesuai kontrak [`SCHEMA.md`](../SCHEMA.md) dan aturan privasi [`RULES.md`](../RULES.md).

## 1. Live Google Spreadsheet (Akun `nurrhmn2084@gmail.com`)

- **Nama File:** `Rohman_Portfolio_CMS_Database`
- **`GOOGLE_SHEETS_ID`:** `1XcbqgZUQYXRgsNgDL3dRc75Ssisf4T_o5fbLhrfCLwI`
- **URL Google Sheets:** `https://docs.google.com/spreadsheets/d/1XcbqgZUQYXRgsNgDL3dRc75Ssisf4T_o5fbLhrfCLwI/edit`
- **Status Privasi:** **0%** nomor WhatsApp pribadi, alamat detail rumah, foto KTM/KTP, atau PIN CV di dalam seluruh tab.

## 2. Daftar Berkas Backup Lokal

- `Rohman_Portfolio_CMS_Database.xlsx` — Workbook Excel 6 sheet terformat rapi (header beku, *auto-width*, siap diunggah ulang ke Google Sheets kapan saja).
- `portfolio-cms-seed.json` — Backup JSON lengkap seluruh 6 tab (`Profile`, `Pillars_Skills`, `Case_Studies`, `Experiences`, `Stories_Publications`, `Certifications`).
- `csv/` — Backup CSV UTF-8 terpisah untuk ke-6 tab:
  - `csv/Profile.csv` (21 baris kunci-nilai)
  - `csv/Pillars_Skills.csv` (14 keahlian terpetakan ke 4 Pilar: `Math`, `Storytelling`, `Leadership`, `Teamwork`)
  - `csv/Case_Studies.csv` (6 studi kasus lengkap dengan *Problem*, *Approach*, *My Role*, *Insight*, dan *CV Bullets*)
  - `csv/Experiences.csv` (12 rekam jejak kepemimpinan, representasi, riset, dan kepanitiaan bebas salah ketik)
  - `csv/Stories_Publications.csv` (4 karya jurnalisme riset, survei kuantitatif, advokasi AI, dan infografis data)
  - `csv/Certifications.csv` (4 sertifikasi kompetensi & program selektif terverifikasi)
- `generate_cms_seed.py` — Skrip Python deterministik pembangun ulang file `.xlsx`, `.json`, dan `.csv`.

## 3. Cara Mengaktifkan Akses Baca Konektor Next.js (`gviz/tq`)

Agar konektor server Next.js (`src/lib/sheets.ts` pada Phase 3) dapat membaca CSV langsung per tab melalui endpoint `https://docs.google.com/spreadsheets/d/<GOOGLE_SHEETS_ID>/gviz/tq?tqx=out:csv&sheet=<TabName>`:

1. Buka spreadsheet `Rohman_Portfolio_CMS_Database` di browser.
2. Klik **File → Share → Publish to web** (*Bagikan → Publikasikan ke web*), lalu pilih **Entire Document** dan klik **Publish**; **atau** klik tombol **Share** di kanan atas → ubah *General access* menjadi **Anyone with the link: Viewer** (*Siapa saja yang memiliki link: Pengakses lihat-saja*).
3. Masukkan nilai `GOOGLE_SHEETS_ID="1XcbqgZUQYXRgsNgDL3dRc75Ssisf4T_o5fbLhrfCLwI"` pada `.env.local` (Phase 2/3) dan Vercel Environment Variables (Phase 6).

## 4. Rumus Otomasi Terjemahan Saat Menambah Data Baru dari HP

Ketika menambah baris baru di Google Sheets dalam Bahasa Indonesia (misal di kolom `B2`), kolom pasangan Bahasa Inggris di sebelahnya dapat diisi manual atau menggunakan rumus:

```excel
=IF(ISBLANK(B2), "", GOOGLETRANSLATE(B2, "id", "en"))
```
