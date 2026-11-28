# Data Schema & Integration Contracts (`SCHEMA.md`)

Dokumen ini mendefinisikan struktur kolom pasti untuk **6 Tab Google Sheets**, kontrak data **GitHub REST API**, serta aturan pemetaan ke Website Portofolio dan Generator CV ATS.

---

## 1. Konvensi Umum Google Sheets

1. **Format Boolean:** Gunakan `TRUE` atau `FALSE` (tidak peka huruf besar/kecil di parser: `true`, `1`, `yes`, `ya` tetap diterima sebagai `true`).
2. **Format List dalam Satu Sel:**
   - Untuk tag singkat (`pillars`, `tech_stack`, `skill_tags`, `cv_track`): pisahkan dengan tanda koma `,` (contoh: `Python, Streamlit, GeoJSON`).
   - Untuk poin pencapaian panjang (`bullets_id`, `bullets_en`): pisahkan antar poin menggunakan karakter `|` atau baris baru (`Alt + Enter` di Google Sheets).
3. **Otomasi Dwibahasa (`ID` → `EN`):**
   - Kolom berakhiran `_id` diisi manual dengan Bahasa Indonesia.
   - Kolom berakhiran `_en` dapat dipasangi rumus otomatis Google Sheets:
     ```excel
     =IF(ISBLANK(B2), "", GOOGLETRANSLATE(B2, "id", "en"))
     ```
   - Jika pemilik ingin menulis istilah Bahasa Inggris yang lebih spesifik secara manual, cukup timpa rumus pada sel tersebut.
4. **Filter Jalur CV (`cv_track`):**
   - Nilai yang diizinkan: `all` (muncul di semua varian CV), atau kombinasi spesifik dari `data`, `business`, `leadership` (contoh: `data, business`).

---

## 2. Spesifikasi 6 Tab Google Sheets

### Tab 1: `Profile`
Menyimpan pasangan kunci-nilai (*key-value*) untuk profil utama dan tautan publik.

| Nama Kolom | Tipe | Wajib | Contoh Nilai (`value_id` / `value_en`) |
| :--- | :--- | :--- | :--- |
| `key` | `string` | Ya | `full_name`, `headline`, `subheadline`, `availability_badge`, `bio_short`, `email`, `linkedin_url`, `github_url`, `education_uni`, `education_major`, `education_period`, `education_hs`, `education_hs_period` |
| `value_id` | `string` | Ya | `Menjembatani Logika Matematika, Data Storytelling, dan Kepemimpinan Kolaboratif.` |
| `value_en` | `string` | Ya | `Where Mathematical Logic Meets Clear Storytelling & Collaborative Leadership.` |

---

### Tab 2: `Pillars_Skills`
Memetakan kemampuan ke dalam **4 Pilar** di website sekaligus mengelompokkan baris **Skills** di CV ATS.

| Nama Kolom | Tipe | Wajib | Keterangan & Nilai Valid |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Ya | ID unik (`sk-01`, `sk-02`, dst.) |
| `pillar` | `enum` | Ya | `Math` \| `Storytelling` \| `Leadership` \| `Teamwork` |
| `skill_group_id` | `string` | Ya | Kategori untuk CV Bahasa Indonesia (misal: `Analisis Data & Pemodelan`, `Visualisasi & BI`, `Kepemimpinan & Strategi`) |
| `skill_group_en` | `string` | Ya | Kategori untuk CV Bahasa Inggris (misal: `Data & Quantitative Modeling`, `BI & Visualization`, `Leadership & Strategy`) |
| `skill_name` | `string` | Ya | Contoh: `Python (Pandas, NumPy, Scikit-Learn)`, `Power BI (Star-Schema)`, `Streamlit`, `Statistical Testing (SPSS)`, `PRD & Business Case`, `Public Speaking` |
| `proof_id` | `string` | Tidak | Bukti singkat 1 frasa untuk kartu 4 Pilar di web (ID) |
| `proof_en` | `string` | Tidak | Bukti singkat 1 frasa untuk kartu 4 Pilar di web (EN) |
| `show_in_cv` | `boolean` | Ya | `TRUE` untuk dicetak di bagian *Skills* CV ATS |
| `cv_track` | `string` | Ya | `all` atau kombinasi `data, business, leadership` |
| `sort_order` | `number` | Ya | Urutan tampil (`1`, `2`, `3`, ...) |

---

### Tab 3: `Case_Studies`
Menyimpan studi kasus terkurasi (*Featured Projects & Collaborative Works*) dengan narasi lengkap.

| Nama Kolom | Tipe | Wajib | Keterangan |
| :--- | :--- | :--- | :--- |
| `slug` | `string` | Ya | URL-friendly ID (`visbi-marketing-bi`, `ipm-clustering-streamlit`, `karhutla-rda-modeling`, `smart-thermal-plate`, `saku-sehat-gojek-case`) |
| `title_id` | `string` | Ya | Judul proyek (ID) |
| `title_en` | `string` | Ya | Judul proyek (EN) |
| `pillars` | `string` | Ya | Kombinasi pilar dipisah koma (`Math, Storytelling, Teamwork`) |
| `period` | `string` | Ya | Tahun / bulan pengerjaan (`2025`, `2026`) |
| `my_role_id` | `string` | Ya | **Bukti Teamwork & Leadership:** Peran spesifik & kolaborasi lintas tim (ID) |
| `my_role_en` | `string` | Ya | **Bukti Teamwork & Leadership:** Peran spesifik & kolaborasi lintas tim (EN) |
| `problem_id` | `string` | Ya | Latar belakang masalah nyata yang dipecahkan (ID) |
| `problem_en` | `string` | Ya | Latar belakang masalah nyata yang dipecahkan (EN) |
| `approach_id` | `string` | Ya | **Bukti Math/Analytical Logic:** Metode kuantitatif, skema data, atau alur riset (ID) |
| `approach_en` | `string` | Ya | **Bukti Math/Analytical Logic:** Metode kuantitatif, skema data, atau alur riset (EN) |
| `insight_id` | `string` | Ya | **Bukti Storytelling:** Temuan kunci & rekomendasi tindakan yang dapat dieksekusi (ID) |
| `insight_en` | `string` | Ya | **Bukti Storytelling:** Temuan kunci & rekomendasi tindakan yang dapat dieksekusi (EN) |
| `cv_bullets_id` | `string` | Ya | 2 poin padat berorientasi hasil khusus untuk dicetak di CV 1 halaman (dipisah `\|`) |
| `cv_bullets_en` | `string` | Ya | 2 poin padat berorientasi hasil khusus untuk CV Bahasa Inggris (dipisah `\|`) |
| `tech_stack` | `string` | Ya | Daftar teknologi dipisah koma (`Power BI, Star-Schema, Excel`) |
| `github_repo` | `string` | Tidak | Nama repo di akun `nur-rohman2084` jika ada (`pemodelan-matematika`) |
| `live_url` | `string` | Tidak | Link aplikasi interaktif (Streamlit / Vercel) |
| `doc_url` | `string` | Tidak | Link laporan riset / Pitch Deck / PRD (view-only) |
| `thumbnail_url` | `string` | Tidak | Path gambar lokal (`/images/projects/...`) atau URL gambar publik |
| `featured_web` | `boolean` | Ya | `TRUE` untuk tampil utama di halaman depan |
| `show_in_cv` | `boolean` | Ya | `TRUE` jika masuk ke seksi *Selected Projects* pada CV |
| `cv_track` | `string` | Ya | `all`, `data`, `business`, `leadership` |
| `sort_order` | `number` | Ya | Urutan prioritas (`1` paling atas) |

---

### Tab 4: `Experiences`
Menyimpan pengalaman kepemimpinan, representasi, redaksi riset, dan kepanitiaan.

| Nama Kolom | Tipe | Wajib | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Ya | ID unik (`exp-gsa`, `exp-novo`, `exp-lpm-riset`, dst.) |
| `role_id` | `string` | Ya | Nama peran dalam Bahasa Indonesia |
| `role_en` | `string` | Ya | Nama peran dalam Bahasa Inggris |
| `organization` | `string` | Ya | Nama institusi/organisasi (`Google Developers`, `Novo Club Batch 4`, `LPM Kentingan UNS`) |
| `type` | `enum` | Ya | `Leadership` \| `Representation` \| `Research` \| `Committee` |
| `period_id` | `string` | Ya | Contoh: `Nov 2026 – Sekarang`, `Apr 2025 – Nov 2025` |
| `period_en` | `string` | Ya | Contoh: `Nov 2026 – Present`, `Apr 2025 – Nov 2025` |
| `impact_metric` | `string` | Tidak | Badge angka ringkas di kartu web (`90% Satisfaction`, `100+ Applicants`, `20+ Cross-Div Team`) |
| `bullets_id` | `string` | Ya | Poin kontribusi & dampak (dipisah `\|` atau baris baru) |
| `bullets_en` | `string` | Ya | Poin kontribusi & dampak versi Inggris |
| `show_in_web` | `boolean` | Ya | `TRUE` untuk tampil di bagian *Leadership & Collaboration* website |
| `show_in_cv` | `boolean` | Ya | `TRUE` untuk masuk ke CV 1 halaman (disarankan 4–5 pengalaman terkuat) |
| `cv_track` | `string` | Ya | `all`, `data`, `business`, `leadership` |
| `sort_order` | `number` | Ya | Urutan prioritas (bukan sekadar kronologis buta, agar *Google Student Ambassador* & *Novo Club* berada di atas) |

---

### Tab 5: `Stories_Publications`
Wadah pembuktian kemampuan **Storytelling**, jurnalisme berbasis riset, edukasi AI, dan infografis.

| Nama Kolom | Tipe | Wajib | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Ya | ID unik (`pub-01`, dst.) |
| `title_id` | `string` | Ya | Judul tulisan / materi edukasi / karya infografis (ID) |
| `title_en` | `string` | Ya | Judul versi Bahasa Inggris (EN) |
| `category` | `enum` | Ya | `Research Journalism` \| `AI & Tech Advocacy` \| `Data Infographic` \| `Analytical Essay` |
| `publisher` | `string` | Ya | Contoh: `LPM Kentingan UNS`, `Google Student Ambassador`, `Festival Ilmiah` |
| `date` | `string` | Ya | Contoh: `2026`, `Nov 2025` |
| `summary_id` | `string` | Ya | Ringkasan 1–2 kalimat mengenai isu & data yang diangkat (ID) |
| `summary_en` | `string` | Ya | Ringkasan 1–2 kalimat versi Bahasa Inggris (EN) |
| `link_url` | `string` | Tidak | Tautan baca artikel / lihat infografis |
| `show_in_web` | `boolean` | Ya | `TRUE` / `FALSE` |
| `sort_order` | `number` | Ya | Urutan tampil |

---

### Tab 6: `Certifications`
Menyimpan daftar sertifikat pelatihan online berbasis kompetensi dan lisensi resmi.

| Nama Kolom | Tipe | Wajib | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Ya | ID unik (`cert-01`, dst.) |
| `name_id` | `string` | Ya | Nama sertifikasi (ID) |
| `name_en` | `string` | Ya | Nama sertifikasi (EN) |
| `issuer` | `string` | Ya | Penerbit resmi (`Google`, `Coursera`, `Dicoding`, `DQLab`, `HackerRank`, dll.) |
| `issue_date` | `string` | Ya | Bulan & tahun terbit (`2025`, `Okt 2026`) |
| `credential_id` | `string` | Tidak | Kode kredensial resmi (opsional) |
| `credential_url` | `string` | Tidak | Link verifikasi penerbit atau link PDF Google Drive (view-only) |
| `skill_tags` | `string` | Ya | Keahlian yang divalidasi (`SQL, Data Analysis, AI Ethics`) |
| `show_in_web` | `boolean` | Ya | `TRUE` (khusus sertifikat kompetensi/program selektif) |
| `show_in_cv` | `boolean` | Ya | `TRUE` (maksimal 3–4 sertifikat paling relevan dicetak ringkas di CV) |
| `cv_track` | `string` | Ya | `all`, `data`, `business`, `leadership` |
| `sort_order` | `number` | Ya | Urutan prioritas |

---

## 3. Kontrak Data GitHub API (`GitHubLabRepo`)

Endpoint sumber: `GET https://api.github.com/users/nur-rohman2084/repos?per_page=100&sort=updated`

```typescript
export interface GitHubLabRepo {
  id: number;
  name: string;               // Contoh: "pemodelan-matematika"
  displayTitle: string;       // Difomat otomatis dari kebab-case -> Title Case jika tidak ada override
  description: string;        // Dari kolom About GitHub
  htmlUrl: string;            // Link ke repositori GitHub
  homepageUrl: string | null; // Link Live Demo (Streamlit / Vercel) dari kolom Website GitHub
  primaryLanguage: string | null;
  topics: string[];           // Contoh: ["portfolio", "math-modeling", "geospatial"]
  starsCount: number;
  updatedAt: string;          // ISO timestamp
  isFeaturedRepo: boolean;    // true jika topics mengandung "portfolio-featured"
}
```

### Aturan Konvensi Topic di GitHub Pemilik:
- Tambahkan topic **`portfolio`** pada setiap repositori yang layak tampil otomatis di bagian *Open Code & Data Lab*.
- Tambahkan topic **`portfolio-featured`** jika ingin diberi lencana sorotan khusus.
- Opsional tag kategori filter di UI: **`math-modeling`**, **`data-analytics`**, **`machine-learning`**, **`web-app`**.
- Repositori kosong (`size === 0` seperti `anava` atau `arsip` sebelum diisi) atau `fork === true` otomatis diabaikan oleh sistem.
