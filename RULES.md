# Project Rules & Standards (`RULES.md`)

Dokumen ini berisi aturan mengikat (*non-negotiable guardrails*) yang wajib dipatuhi selama pengembangan, penulisan konten, dan pemeliharaan **`rohman-portfolio`**—baik oleh developer maupun oleh AI Agent.

---

## 1. Aturan Personal Branding & HR Copywriting

1. **Larangan Identitas "Intern" di Headline:**
   - Jangan pernah menulis *"Data Analyst Intern"* atau *"Leadership Intern"* sebagai judul profesi utama. Posisikan diri berdasarkan kapabilitas (*Analytical Problem-Solver · Data & Business Insights · Collaborative Leader*), dan letakkan informasi magang khusus pada *Availability Badge*.
2. **Prinsip *"Show, Don't Claim"* (Anti-Klise):**
   - Dilarang menulis klaim sifat kosong seperti *"Memiliki leadership yang kuat dan komunikasi yang baik"* tanpa bukti konkret.
   - Setiap klaim wajib diikuti **konteks tindakan + kolaborasi + hasil/angka** (contoh: *"Memimpin 20+ anggota lintas divisi..."*, *"Mencapai 90% tingkat kepuasan bagi 70+ peserta..."*, *"Memverifikasi akurasi 100+ data pendaftaran & karya..."*).
3. **Pembingkaian Jujur untuk Proyek Kompetisi:**
   - Untuk proyek yang berasal dari kompetisi yang belum meraih gelar juara (*Saku Sehat Gojek Case, Archive Academy, Anava Dataverse, Digital Twin PLN, Smart AgriTech*), **dilarang mengklaim gelar pemenang/finalis palsu**.
   - Bingkai proyek tersebut secara profesional sebagai **Selected Case Studies & Collaborative Team Projects**, dengan menonjolkan ketajaman pemecahan masalah dan kolom **Teamwork & My Role**.
4. **Kurasi Ketat Sertifikat Pelatihan:**
   - Hanya masukkan sertifikat yang menguji kompetensi, kelulusan proyek, atau seleksi ketat.
   - Dilarang memasukkan sertifikat kehadiran seminar/webinar pasif.
   - Dilarang menampilkan deretan gambar pindaian sertifikat berukuran besar di halaman utama; gunakan daftar teks terverifikasi yang bersih dengan tautan `Verify ↗`.
5. ** Standar Bahasa & Ejaan Setara Publikasi:**
   - Pastikan kesejajaran kualitas antara Bahasa Indonesia (`ID`) dan Bahasa Inggris (`EN`).
   - Periksa seluruh penulisan jabatan dan bulan agar bebas salah ketik yang sebelumnya muncul di CV lama (wajib `Head of Division` bukan *Devision*, `Mei` kapital, kurung tutup lengkap, spasi antar kata rapi).

---

## 2. Aturan Privasi & Keamanan (Wajib Mutlak)

1. **Proteksi Data Pribadi di Ruang Publik:**
   - **Dilarang keras** menampilkan Nomor WhatsApp/Telepon pribadi, alamat rumah detail, maupun foto kartu identitas (KTM/KTP) pada halaman publik, kode *frontend*, repositori GitHub publik, maupun tab Google Sheets publik.
   - Halaman publik **tidak boleh** menyediakan tombol unduh CV bebas; semua ajakan kontak publik diarahkan ke **Email (`nurrhmn2084@gmail.com`)** dan **LinkedIn**.
2. **Keamanan PIN & Server Environment:**
   - Nilai `CV_ACCESS_PIN` dan `PRIVATE_PHONE_NUMBER` **hanya boleh** disimpan di `.env.local` (lokal) dan *Vercel Environment Variables* (produksi) **tanpa** awalan `NEXT_PUBLIC_`.
   - File `.env`, `.env.local`, dan `.env.production` wajib masuk ke `.gitignore` sejak inisiasi repositori pertama.
   - Endpoint verifikasi PIN (`/api/cv/unlock`) wajib berjalan di sisi server menggunakan perbandingan waktu konstan (`crypto.timingSafeEqual`) dan pembatasan percobaan (*rate limiting*).

---

## 3. Aturan Lingkungan Kerja & Rekayasa Kode

1. **Larangan Menyimpan Proyek Koding di Dalam OneDrive:**
   - Folder proyek aktif **dilarang** diletakkan di dalam direktori yang disinkronkan OneDrive (`C:\Users\Lenovo\OneDrive\...`) untuk mencegah sinkronisasi puluhan ribu file `node_modules`/`.next` dan error penguncian file (*EPERM / file lock*).
   - Gunakan direktori kerja lokal murni (`C:\Users\Lenovo\.gemini\antigravity\scratch\rohman-portfolio` atau direktori lokal non-OneDrive) dan gunakan **GitHub** sebagai penyimpanan cloud utama.
2. **Ketahanan terhadap Data Eksternal (*Defensive Parsing*):**
   - Semua data yang masuk dari Google Sheets dan GitHub API wajib melewati validasi **Zod** dengan nilai *default* aman.
   - Jika satu baris di Google Sheets kosong atau salah format saat diedit lewat HP, website **dilarang error 500**—sistem wajib mengabaikan baris tidak valid tersebut atau jatuh ke `fallback-seed.ts`.
3. **Kualitas TypeScript & Komponen:**
   - Gunakan TypeScript *strict mode* tanpa `any` sembarangan.
   - Pisahkan logika penarikan data server (`src/lib/`) dari komponen antarmuka (`src/components/`).

---

## 4. Aturan Desain UI & Standar Cetak CV ATS

1. **Estetika Website (*Luminous Soft-Glassmorphism* — Acuan `DESIGN.md`):**
   - Utamakan permukaan kartu kaca bersih (`bg-white/75 backdrop-blur-xl`) di atas kanvas terang *Pearl Mist* (`#F4F6FC`) dengan teks gelap kontras tinggi (`#0F172A`), aksen gradien indigo-violet yang elegan, dan hirarki visual yang langsung tertangkap dalam 15 detik.
   - Dilarang menggunakan kartu miring 3D (*tilted cards*) atau objek bola 3D melayang yang mengganggu fokus mata HR saat memindai teks.
2. **Aturan Ketat Generator CV ATS (`/cv-studio`):**
   - Hasil cetak PDF wajib **pas 1 halaman A4** untuk standar mahasiswa/fresh graduate (batas otomatis maksimal 4–5 pengalaman terkuat dan 3–4 proyek terpilih sesuai *track*).
   - Gunakan tata letak **1 kolom bersih** tanpa tabel bersarang rumit, tanpa grafik batang persentase keahlian (*skill bars*), dan tanpa foto wajah agar 100% ramah mesin pembaca **ATS (Applicant Tracking System)**.
   - Hirarki urutan seksi di CV wajib mengutamakan daya jual tertinggi: **Header Kontak → Ringkasan Profesional → Pendidikan → Kepemimpinan & Pengalaman Terpilih → Proyek Analitis & Kolaboratif Terpilih → Keahlian & Sertifikasi**.
