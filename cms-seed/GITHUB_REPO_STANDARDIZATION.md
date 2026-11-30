# Panduan Standarisasi Repositori GitHub Pendukung (`PLAN.md` 6.1)

Website portofolio (`src/lib/github.ts`) telah dikonfigurasi secara cerdas untuk:
1. **Otomatis menyembunyikan** repositori kosong (`size === 0`, seperti `anava` dan `arsip`) maupun repositori *fork*.
2. **Otomatis menarik** repositori publik milik `@nur-rohman2084` yang diberi GitHub Topic **`portfolio`** (serta menaruh repositori bertopik **`portfolio-featured`** di urutan paling atas).

Berikut panduan 60 detik untuk menstandarisasi repositori GitHub pendukungmu kapan saja langsung dari halaman GitHub:

---

## 1. `pemodelan-matematika`
- **About Description:** `2D Reaction–Diffusion–Advection (RDA) finite-difference PDE simulation of Central Kalimantan peatland fire propagation using ERA5 meteorology & VIIRS NOAA-20 thermal hotspots.`
- **Topics:** `portfolio`, `portfolio-featured`, `mathematical-modeling`, `pde`, `geospatial`, `python`

## 2. `datsa`
- **About Description:** `Python & Scikit-Learn machine learning estimator predicting household electrical load and tariff tiers across appliance usage features.`
- **Topics:** `portfolio`, `machine-learning`, `data-analytics`, `scikit-learn`, `python`

## 3. `arsip1.0`
- **About Description:** `Full-stack gamified EdTech archiving platform built with React, Express.js REST API, and SQLite featuring an interactive 8-turret student map and teacher analytics dashboard.`
- **Homepage URL:** `https://folder-baru-git-main-mee-eb0b.vercel.app`
- **Topics:** `portfolio`, `edtech`, `web-app`, `react`, `express`

## 4. `tbp-analisis-real-sensor-ml` *(Saat Diubah ke Public)*
- **Visibility:** Settings → Danger Zone → Change visibility → **Public**
- **About Description:** `Real Analysis mathematical certification framework (Lipschitz, Rolle & Mean Value Theorems) benchmarking 9 Machine Learning regression surrogates across 600 Monte Carlo replications.`
- **Topics:** `portfolio`, `portfolio-featured`, `real-analysis`, `machine-learning`, `monte-carlo`, `python`

## 5. `indonesia-ipm-clustering` *(Opsional Upload Proyek Streamlit IPM 38 Provinsi)*
- **About Description:** `K-Means unsupervised clustering and interactive Streamlit & Plotly geospatial dashboard analyzing 2025 BPS Human Development Index disparities across 38 Indonesian provinces.`
- **Topics:** `portfolio`, `portfolio-featured`, `streamlit`, `clustering`, `data-storytelling`, `python`

## 6. Repositori Kosong (`anava`, `arsip`)
- Website portofolio **sudah otomatis mengabaikan** repositori berukuran `0 KB` (`size > 0`), namun untuk kerapian profil utama GitHub-mu, kamu juga dapat mengubah `anava` dan `arsip` menjadi **Private** atau **Archive** melalui menu **Settings** masing-masing repo.
