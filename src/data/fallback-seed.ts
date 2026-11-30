import {
  type CaseStudy,
  type CertificationItem,
  type ExperienceItem,
  type GitHubLabRepo,
  type PillarSkill,
  type PortfolioDataBundle,
  type PortfolioProfile,
  type RawProfileRow,
  type StoryPublication,
  RawCaseStudyRowSchema,
  RawCertificationRowSchema,
  RawExperienceRowSchema,
  RawPillarSkillRowSchema,
  RawStoryPublicationRowSchema,
} from "@/types/portfolio";

/* ============================================================================
 * Zero-Downtime Curated Fallback Seed (ARCHITECTURE.md Section 3.4)
 * Synchronized 1:1 with the 6-tab Rohman_Portfolio_CMS_Database Google Sheet.
 * Contains 0% private phone numbers, home addresses, or access PINs.
 * ============================================================================ */

export const FALLBACK_RAW_PROFILE_ROWS: RawProfileRow[] = [
  {
    "key": "full_name",
    "value_id": "Mohamad Nur Rohman",
    "value_en": "Mohamad Nur Rohman"
  },
  {
    "key": "headline",
    "value_id": "Pemimpin Analitis & Pencerita Data",
    "value_en": "Analytical Leader & Data Storyteller"
  },
  {
    "key": "role_positioning",
    "value_id": "Pemecah Masalah Analitis · Wawasan Data & Bisnis · Pemimpin Kolaboratif",
    "value_en": "Analytical Problem-Solver · Data & Business Insights · Collaborative Leader"
  },
  {
    "key": "subheadline",
    "value_id": "Menjembatani Logika Matematika, Data Storytelling, dan Kepemimpinan Kolaboratif untuk Memecahkan Masalah Nyata.",
    "value_en": "Where Mathematical Logic Meets Clear Storytelling & Collaborative Leadership."
  },
  {
    "key": "availability_badge",
    "value_id": "Terbuka untuk Magang: Data & Business Analytics · Strategi Produk/Proyek · Management Trainee",
    "value_en": "Open for Internship: Data & Business Analytics · Product/Project Strategy · Management Trainee"
  },
  {
    "key": "bio_short",
    "value_id": "Mahasiswa S1 Matematika Universitas Sebelas Maret (UNS) yang memadukan pemodelan kuantitatif, analitik bisnis (Python, SQL, Power BI), dan jurnalisme riset. Terpilih sebagai Google Student Ambassador 2025 & Head of Division Novo Club Batch 4—memimpin 20+ staf lintas divisi dengan 90% kepuasan peserta.",
    "value_en": "Mathematics undergraduate at Universitas Sebelas Maret (UNS) combining quantitative modeling, business analytics (Python, SQL, Power BI), and research journalism. Selected as a 2025 Google Student Ambassador & Head of Division at Novo Club Batch 4—leading 20+ cross-functional staff with 90% attendee satisfaction."
  },
  {
    "key": "about_title",
    "value_id": "Berpikir Terstruktur dengan Logika, Bergerak Bersama Tim",
    "value_en": "Thinking in Equations, Leading with Empathy"
  },
  {
    "key": "about_narrative",
    "value_id": "Berangkat dari disiplin Matematika FMIPA UNS, saya terbiasa membedah persoalan kompleks ke dalam kerangka kuantitatif yang terukur—mulai dari arsitektur Star-Schema Power BI, klasterisasi machine learning, hingga simulasi persamaan diferensial parsial. Melalui peran di Google Student Ambassador, Novo Club by ParagonCorp, dan Redaksi Riset LPM Kentingan, saya menerjemahkan temuan analitis tersebut menjadi cerita data, strategi produk, dan eksekusi kolaboratif yang berdampak nyata.",
    "value_en": "Rooted in Mathematics at Universitas Sebelas Maret, I break down ambiguous challenges into measurable quantitative frameworks—from Star-Schema Power BI models and machine learning clustering to partial differential equation simulations. Through leadership and editorial roles at Google Student Ambassadors, Novo Club by ParagonCorp, and LPM Kentingan Research Desk, I translate complex data into clear narratives, product strategies, and collaborative execution."
  },
  {
    "key": "cv_summary_all",
    "value_id": "Mahasiswa S1 Matematika Universitas Sebelas Maret dengan kombinasi kuat pada pemodelan kuantitatif, analitik data bisnis (Python, SQL, Power BI, Streamlit), jurnalisme berbasis riset, dan kepemimpinan program strategis. Terpilih sebagai Google Student Ambassador 2025 dan Head of Division Event Project Novo Club Batch 4; berpengalaman mengoordinasikan 20+ anggota lintas divisi, mengaudit akurasi 100+ data/karya kompetisi, serta memimpin program bagi 70+ peserta dengan 90% tingkat kepuasan.",
    "value_en": "Undergraduate Mathematics student at Universitas Sebelas Maret blending quantitative modeling, business data analytics (Python, SQL, Power BI, Streamlit), research-backed journalism, and strategic program leadership. Selected as a 2025 Google Student Ambassador and Head of Division (Event Project) at Novo Club Batch 4; experienced in coordinating 20+ cross-divisional team members, auditing 100+ competition datasets/entries, and leading 70+ participant programs with a 90% satisfaction rate."
  },
  {
    "key": "cv_summary_data",
    "value_id": "Mahasiswa S1 Matematika Universitas Sebelas Maret yang berfokus pada Data & Business Analytics, pemodelan statistik-matematis, dan visualisasi interaktif. Berpengalaman merancang dashboard Power BI berbasis Star-Schema (evaluasi 26.000+ log funnel web & ROAS lintas kanal), klasterisasi K-Means 38 provinsi di Streamlit, sertifikasi model Machine Learning berbasis Analisis Real (600 replikasi Monte Carlo), serta survei kuantitatif skala kampus (n=157 dari populasi 40.000+ mahasiswa).",
    "value_en": "Mathematics undergraduate at Universitas Sebelas Maret specializing in Data & Business Analytics, statistical-mathematical modeling, and interactive data storytelling. Experienced in architecting Star-Schema Power BI dashboards (26,000+ web funnel logs & omnichannel ROAS), K-Means clustering across 38 provinces in Streamlit, Real Analysis-certified Machine Learning validation (600 Monte Carlo replications), and campus-wide quantitative survey analytics (n=157 from a 40,000+ student population)."
  },
  {
    "key": "cv_summary_leadership",
    "value_id": "Mahasiswa S1 Matematika Universitas Sebelas Maret dengan rekam jejak kepemimpinan strategis, manajemen pemangku kepentingan, riset kebijakan/bisnis, dan komunikasi publik. Dipercaya sebagai Head of Division Event Project Novo Club Batch 4, Google Student Ambassador 2025, Staf Redaksi Riset LPM Kentingan, serta 3x Koordinator Acara/Kurikulum yang memimpin 20+ panitia lintas divisi, merumuskan RAB taktis, dan mencapai 90% kepuasan bagi 70+ peserta.",
    "value_en": "Mathematics undergraduate at Universitas Sebelas Maret with a proven track record in strategic leadership, stakeholder management, business/policy research, and public communication. Trusted as Head of Division (Event Project) at Novo Club Batch 4, 2025 Google Student Ambassador, Research Editorial Staff at LPM Kentingan, and 3x Event/Curriculum Coordinator leading 20+ cross-functional staff, managing tactical budgets (RAB), and achieving 90% satisfaction across 70+ participants."
  },
  {
    "key": "credentials_bar",
    "value_id": "Matematika @ UNS · Google Student Ambassador 2025 · Head of Division @ Novo Club · LPM Kentingan",
    "value_en": "Mathematics @ UNS · Google Student Ambassador 2025 · Head of Division @ Novo Club · LPM Kentingan"
  },
  {
    "key": "location_public",
    "value_id": "Surakarta, Jawa Tengah",
    "value_en": "Surakarta, Central Java, Indonesia"
  },
  {
    "key": "email",
    "value_id": "nurrhmn2084@gmail.com",
    "value_en": "nurrhmn2084@gmail.com"
  },
  {
    "key": "linkedin_url",
    "value_id": "https://www.linkedin.com/in/nurrohman2084",
    "value_en": "https://www.linkedin.com/in/nurrohman2084"
  },
  {
    "key": "github_url",
    "value_id": "https://github.com/nur-rohman2084",
    "value_en": "https://github.com/nur-rohman2084"
  },
  {
    "key": "instagram_url",
    "value_id": "https://www.instagram.com/nurrohman.mnr/?hl=id",
    "value_en": "https://www.instagram.com/nurrohman.mnr/?hl=id"
  },
  {
    "key": "education_uni",
    "value_id": "Universitas Sebelas Maret (UNS)",
    "value_en": "Universitas Sebelas Maret (UNS)"
  },
  {
    "key": "education_major",
    "value_id": "Sarjana Matematika (S1), Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA)",
    "value_en": "Bachelor of Science in Mathematics, Faculty of Mathematics and Natural Sciences (FMIPA)"
  },
  {
    "key": "education_period",
    "value_id": "Agu 2024 – Sekarang",
    "value_en": "Aug 2024 – Present"
  },
  {
    "key": "education_hs",
    "value_id": "MAN 1 Tegal — Matematika dan Ilmu Pengetahuan Alam (MIPA)",
    "value_en": "MAN 1 Tegal — Mathematics and Natural Sciences (MIPA)"
  },
  {
    "key": "education_hs_period",
    "value_id": "Jul 2020 – Mei 2023",
    "value_en": "Jul 2020 – May 2023"
  }
];

const RAW_SKILLS = [
  {
    "id": "sk-01",
    "pillar": "Math",
    "skill_group_id": "Analisis Data & Pemodelan Kuantitatif",
    "skill_group_en": "Data Analytics & Quantitative Modeling",
    "skill_name": "Python (Pandas, NumPy, Scikit-Learn, SciPy)",
    "proof_id": "Klasterisasi K-Means 38 provinsi & eksperimen 600 replikasi Monte Carlo",
    "proof_en": "K-Means clustering across 38 provinces & 600-replication Monte Carlo validation",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 1
  },
  {
    "id": "sk-02",
    "pillar": "Math",
    "skill_group_id": "Analisis Data & Pemodelan Kuantitatif",
    "skill_group_en": "Data Analytics & Quantitative Modeling",
    "skill_name": "Structured Query Language (SQL)",
    "proof_id": "Sertifikasi kompetensi query basis data relasional, DDL & DML (Dicoding)",
    "proof_en": "Certified relational database querying, DDL & DML (Dicoding)",
    "show_in_cv": "TRUE",
    "cv_track": "data, business",
    "sort_order": 2
  },
  {
    "id": "sk-03",
    "pillar": "Math",
    "skill_group_id": "Analisis Data & Pemodelan Kuantitatif",
    "skill_group_en": "Data Analytics & Quantitative Modeling",
    "skill_name": "Mathematical & Numerical Modeling (PDE, Finite Difference, Fourier)",
    "proof_id": "Simulasi numerik RDA Karhutla (720 jam ERA5) & PDE Smart Thermal Plate",
    "proof_en": "Numerical RDA peat-fire simulation (720h ERA5) & Smart Thermal Plate PDEs",
    "show_in_cv": "TRUE",
    "cv_track": "data",
    "sort_order": 3
  },
  {
    "id": "sk-04",
    "pillar": "Math",
    "skill_group_id": "Analisis Data & Pemodelan Kuantitatif",
    "skill_group_en": "Data Analytics & Quantitative Modeling",
    "skill_name": "Statistical Testing & Survey Sampling (Slovin, Wilcoxon, Kendall, Likert)",
    "proof_id": "Survei primer n=157 dari populasi 40.000+ mahasiswa & uji nonparametrik",
    "proof_en": "Primary survey n=157 from 40,000+ student population & nonparametric testing",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 4
  },
  {
    "id": "sk-05",
    "pillar": "Storytelling",
    "skill_group_id": "Business Intelligence & Visualisasi Data",
    "skill_group_en": "Business Intelligence & Data Storytelling",
    "skill_name": "Power BI (Star-Schema Data Modeling & DAX)",
    "proof_id": "Dashboard eksekutif evaluasi 26.000+ web funnel logs & efisiensi ROAS 8 kanal",
    "proof_en": "Executive dashboard evaluating 26,000+ web funnel logs & 8-channel ROAS",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 5
  },
  {
    "id": "sk-06",
    "pillar": "Storytelling",
    "skill_group_id": "Business Intelligence & Visualisasi Data",
    "skill_group_en": "Business Intelligence & Data Storytelling",
    "skill_name": "Streamlit, Plotly & Matplotlib",
    "proof_id": "Aplikasi web interaktif pemetaan disparitas IPM & simulasi prediktif",
    "proof_en": "Interactive web apps for regional HDI welfare mapping & predictive simulation",
    "show_in_cv": "TRUE",
    "cv_track": "data, business",
    "sort_order": 6
  },
  {
    "id": "sk-07",
    "pillar": "Storytelling",
    "skill_group_id": "Riset, Komunikasi & Strategi Produk",
    "skill_group_en": "Research, Communication & Product Strategy",
    "skill_name": "Research Journalism & Policy Brief Writing",
    "proof_id": "Liputan berbasis data primer & evaluasi kebijakan publik di LPM Kentingan",
    "proof_en": "Primary-source investigative reporting & policy evaluation briefs at LPM Kentingan",
    "show_in_cv": "TRUE",
    "cv_track": "business, leadership",
    "sort_order": 7
  },
  {
    "id": "sk-08",
    "pillar": "Storytelling",
    "skill_group_id": "Riset, Komunikasi & Strategi Produk",
    "skill_group_en": "Research, Communication & Product Strategy",
    "skill_name": "Public Speaking, Moderation & Ethical AI Advocacy",
    "proof_id": "Fasilitator lokakarya Gemini AI (Google Student Ambassador) & MC/Moderator",
    "proof_en": "Gemini AI workshop facilitator (Google Student Ambassador) & MC/Moderator",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 8
  },
  {
    "id": "sk-09",
    "pillar": "Leadership",
    "skill_group_id": "Kepemimpinan & Manajemen Program",
    "skill_group_en": "Leadership & Program Management",
    "skill_name": "Strategic Roadmap, OKR & Program Design",
    "proof_id": "Merancang peta jalan satu periode divisi Event Project di Novo Club Batch 4",
    "proof_en": "Designing full-term Event Project roadmap & KPIs at Novo Club Batch 4",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 9
  },
  {
    "id": "sk-10",
    "pillar": "Leadership",
    "skill_group_id": "Kepemimpinan & Manajemen Program",
    "skill_group_en": "Leadership & Program Management",
    "skill_name": "Tactical Budgeting (RAB) & On-Site Risk Mitigation",
    "proof_id": "Optimasi RAB operasional & manajemen 70+ peserta dengan 90% kepuasan",
    "proof_en": "Tactical budget optimization & on-site execution for 70+ attendees at 90% satisfaction",
    "show_in_cv": "TRUE",
    "cv_track": "business, leadership",
    "sort_order": 10
  },
  {
    "id": "sk-11",
    "pillar": "Leadership",
    "skill_group_id": "Kepemimpinan & Manajemen Program",
    "skill_group_en": "Leadership & Program Management",
    "skill_name": "Curriculum Architecture & Issue Framing",
    "proof_id": "Analisis tren industri & kerangka materi seminar di UNS Career Festival 2025",
    "proof_en": "Industry trend analysis & seminar curriculum design at UNS Career Festival 2025",
    "show_in_cv": "TRUE",
    "cv_track": "leadership",
    "sort_order": 11
  },
  {
    "id": "sk-12",
    "pillar": "Teamwork",
    "skill_group_id": "Kolaborasi Lintas Fungsi & Eksekusi Produk",
    "skill_group_en": "Cross-Functional Collaboration & Execution",
    "skill_name": "Cross-Divisional & External Stakeholder Alignment",
    "proof_id": "Mengorkestrasi 20+ panitia lintas divisi serta komunikasi pembicara, mitra, & vendor",
    "proof_en": "Orchestrating 20+ cross-divisional staff and external speakers, partners, & vendors",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 12
  },
  {
    "id": "sk-13",
    "pillar": "Teamwork",
    "skill_group_id": "Kolaborasi Lintas Fungsi & Eksekusi Produk",
    "skill_group_en": "Cross-Functional Collaboration & Execution",
    "skill_name": "Product Requirements (PRD), Business Case & Go-To-Market",
    "proof_id": "Perancangan konsep fintech preventif Saku Sehat (CekDulu AI) & model freemium",
    "proof_en": "Co-designing Saku Sehat preventive fintech PRD (CekDulu AI) & freemium model",
    "show_in_cv": "TRUE",
    "cv_track": "business, leadership",
    "sort_order": 13
  },
  {
    "id": "sk-14",
    "pillar": "Teamwork",
    "skill_group_id": "Alat Kolaborasi & Publikasi Teknis",
    "skill_group_en": "Technical & Collaborative Tooling",
    "skill_name": "Microsoft Excel, Google Workspace, LaTeX, Git/GitHub & Canva",
    "proof_id": "Verifikasi 100+ karya kompetisi, penulisan naskah ilmiah LaTeX, & kolaborasi kode",
    "proof_en": "100+ competition entry data auditing, LaTeX typesetting, & Git code collaboration",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 14
  }
];

const RAW_CASE_STUDIES = [
  {
    "slug": "visbi-marketing-bi",
    "title_id": "Evaluasi Efisiensi Anggaran Iklan & Funnel Konversi E-Commerce (VISBI 2026)",
    "title_en": "Omnichannel Ad-Spend Efficiency & E-Commerce Conversion Funnel BI (VISBI 2026)",
    "pillars": "Math, Storytelling, Leadership",
    "period": "Jul 2026",
    "my_role_id": "Analis Business Intelligence & Pencerita Data — merancang arsitektur data Star-Schema di Power BI, membangun metrik DAX evaluasi 8 kanal pemasaran, dan menyusun laporan rekomendasi realokasi anggaran tingkat eksekutif.",
    "my_role_en": "Business Intelligence Analyst & Data Storyteller — architected the Star-Schema data model in Power BI, engineered DAX performance metrics across 8 marketing channels, and authored executive budget-reallocation recommendations.",
    "problem_id": "Perusahaan menghadapi pembengkakan biaya iklan digital hingga miliaran rupiah sepanjang tahun 2025 dengan total realisasi pendapatan Rp455,8 juta, disertai tingginya kehilangan calon pembeli pada alur perjalanan situs web.",
    "problem_en": "The business suffered multi-billion-rupiah digital ad overspending across 2025 against IDR 455.8M in realized revenue, compounded by severe customer drop-offs across its web purchase funnel.",
    "approach_id": "Mengintegrasikan tabel transaksi, anggaran, konten iklan (dim_ad_content), dan 26.000 log aktivitas pengguna (fact_web_events) ke dalam model Star-Schema Power BI untuk mengukur ROAS per kanal, konversi funnel 5 tahap, dan efektivitas teks Call-to-Action (CTA).",
    "approach_en": "Modeled transaction, budget, ad-content (dim_ad_content), and 26,000 user activity log records (fact_web_events) into a Power BI Star-Schema to quantify channel ROAS, 5-stage funnel conversion, and Call-to-Action (CTA) CTR.",
    "insight_id": "Mengungkap kontras tajam antara efisiensi kanal organik-retensi (SEO ROAS 4,46x; Instagram Organic 3,16x; Email Marketing Rp144,79 juta / ROAS 1,85x) terhadap kebocoran Paid Ads (Meta, Google, TikTok Ads ROAS <= 0,01x), sekaligus memetakan titik drop-off terbesar di Product View ke Add to Cart (75,02%) dan keunggulan CTA interaktif 'Chat Admin' (CTR 5,78%).",
    "insight_en": "Exposed a stark divide between profitable organic/retention channels (SEO 4.46x ROAS; Instagram Organic 3.16x; Email Marketing IDR 144.79M / 1.85x ROAS) and unprofitable Paid Ads (Meta, Google, TikTok Ads <= 0.01x ROAS), while pinpointing a 75.02% Product View-to-Cart drop-off and 'Chat Admin' as the top-performing CTA (5.78% CTR).",
    "cv_bullets_id": "Merancang dashboard eksekutif Power BI berbasis arsitektur Star-Schema dan DAX untuk mengaudit efisiensi ROAS pada 8 kanal pemasaran serta 26.000 log aktivitas web pelanggan.|Mengidentifikasi kebocoran anggaran iklan berbayar (ROAS <= 0,01x) vs keunggulan kanal organik-retensi (SEO ROAS 4,46x; Email Rp144,8 juta) serta titik drop-off kritis 75,02% pada tahap Product View ke Add to Cart.",
    "cv_bullets_en": "Architected an executive Power BI dashboard using Star-Schema modeling and DAX to audit omnichannel ROAS across 8 marketing channels and 26,000 customer web event logs.|Uncovered paid-ads budget leakage (ROAS <= 0.01x) versus high-ROI organic/retention channels (SEO 4.46x ROAS; Email IDR 144.8M) and pinpointed a critical 75.02% funnel drop-off from Product View to Add to Cart.",
    "tech_stack": "Power BI, Star-Schema, DAX, Excel, Funnel Analytics",
    "github_repo": "",
    "live_url": "",
    "doc_url": "",
    "thumbnail_url": "/images/projects/visbi-marketing-bi.svg",
    "featured_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 1
  },
  {
    "slug": "ipm-clustering-streamlit",
    "title_id": "Klasterisasi Kesejahteraan 38 Provinsi Indonesia Berbasis Indeks Pembangunan Manusia (IPM)",
    "title_en": "Human Development Index (HDI) Welfare Clustering Across 38 Indonesian Provinces",
    "pillars": "Math, Storytelling, Teamwork",
    "period": "Des 2025",
    "my_role_id": "Analis Data & Pengembang Dashboard (Proyek Kolaboratif 3 Mahasiswa Matematika UNS) — memimpin standarisasi dataset BPS 38 provinsi, pemodelan klaster K-Means, uji korelasi antar-indikator, serta perumusan rekomendasi kebijakan asimetris.",
    "my_role_en": "Data Analyst & Dashboard Developer (3-Person Mathematics Team Project at UNS) — led BPS 38-province data standardization, K-Means clustering, cross-indicator correlation analysis, and asymmetric policy synthesis.",
    "problem_id": "Kebijakan pembangunan seragam belum efektif menjawab ketimpangan struktural Barat-Timur Indonesia, tercermin dari daya beli warga DKI Jakarta (Rp20,6 juta) yang mencapai 4x lipat Papua Pegunungan (Rp5,8 juta) dan jurang harapan hidup puluhan tahun.",
    "problem_en": "Uniform development policies fail to address Indonesia's stark regional disparities, where Jakarta's adjusted per-capita purchasing power (IDR 20.6M) is nearly 4x that of Highland Papua (IDR 5.8M) alongside multi-decade life-expectancy gaps.",
    "approach_id": "Menerapkan algoritma Unsupervised Machine Learning (K-Means Clustering) menggunakan Python (Scikit-Learn) atas 4 dimensi pembentuk IPM BPS 2025 pada 38 provinsi (Umur Harapan Hidup, Harapan Lama Sekolah, Rata-rata Lama Sekolah, dan Pengeluaran Per Kapita), lalu menyajikannya sebagai dashboard geospasial interaktif di Streamlit & Plotly.",
    "approach_en": "Applied Unsupervised Machine Learning (K-Means Clustering) in Python (Scikit-Learn) across all 38 provinces using 4 official 2025 BPS HDI pillars (Life Expectancy, Expected Years of Schooling, Mean Years of Schooling, and Adjusted Per-Capita Expenditure), deployed via an interactive Streamlit & Plotly web dashboard.",
    "insight_id": "Mengelompokkan provinsi secara objektif ke dalam 3 zona (Zona Maju Global, Zona Berkembang / Middle-Income Trap dengan pendidikan stagnan di tingkat SMP, dan Zona Tertinggal dengan RLS 4–6 tahun), membuktikan pendidikan sebagai pengungkit utama daya beli untuk menyusun 3 lapis intervensi kebijakan asimetris.",
    "insight_en": "Segmented Indonesia's 38 provinces into 3 actionable clusters (Global Advanced, Middle-Income Trap with junior-secondary schooling stagnation, and Underserved Crisis Zones with 4–6 Mean Years of Schooling), proving education's strong correlation with purchasing power to guide 3 asymmetric policy tracks.",
    "cv_bullets_id": "Mengembangkan pipeline K-Means Clustering menggunakan Python (Scikit-Learn, Pandas) atas 4 indikator IPM BPS pada 38 provinsi Indonesia dan memvisualisasikannya ke dalam dashboard interaktif Streamlit & Plotly.|Memetakan 3 zona ketimpangan wilayah (Maju, Middle-Income Trap, Tertinggal) serta membuktikan korelasi kuat Rata-rata Lama Sekolah terhadap pengeluaran per kapita sebagai dasar rekomendasi kebijakan asimetris.",
    "cv_bullets_en": "Engineered a K-Means Clustering pipeline in Python (Scikit-Learn, Pandas) across 4 official BPS Human Development Index indicators for all 38 Indonesian provinces, deployed via an interactive Streamlit & Plotly dashboard.|Mapped 3 structural welfare zones (Advanced, Middle-Income Trap, Underserved) and quantified the strong correlation between Mean Years of Schooling and per-capita expenditure to formulate asymmetric policy interventions.",
    "tech_stack": "Python, Scikit-Learn, Pandas, Plotly, Streamlit",
    "github_repo": "",
    "live_url": "",
    "doc_url": "",
    "thumbnail_url": "/images/projects/ipm-clustering-streamlit.svg",
    "featured_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 2
  },
  {
    "slug": "sensor-nonlinear-real-analysis",
    "title_id": "Sertifikasi Matematis Analisis Real pada Model Machine Learning untuk Sistem Sensor Nonlinear",
    "title_en": "Real Analysis Structural Certification of Machine Learning Surrogates for Nonlinear Sensor Systems",
    "pillars": "Math, Teamwork, Storytelling",
    "period": "Nov 2026",
    "my_role_id": "Penulis Pertama & Perumus Model Analitik (Tim Riset 3 Mahasiswa Matematika UNS) — merumuskan definisi formal Model Prediksi Tersertifikasi, membuktikan eksistensi ambang via Sifat Kelengkapan R & konvergensi Babilonia, serta menyusun Bagian 1–4 naskah ilmiah.",
    "my_role_en": "First Author & Lead Analytical Modeler (3-Person UNS Mathematics Research Team) — formulated the Certified Predictive Model definition, proved alarm-threshold existence via Completeness of R and Babylonian quadratic convergence, and authored Sections 1–4.",
    "problem_id": "Pemilihan model Machine Learning untuk kalibrasi sensor kritis yang hanya mengandalkan RMSE/MAE kecil berisiko meloloskan model dengan osilasi turunan palsu, pergeseran titik jenuh maksimum, atau keterlambatan aktivasi peringatan dini (false negative).",
    "problem_en": "Selecting Machine Learning surrogate models for safety-critical sensors solely by low test RMSE/MAE risks deploying models that violate physical monotonicity, mislocate saturation peaks, or trigger delayed alarm thresholds.",
    "approach_id": "Membangun kerangka sertifikasi matematis berbasis Analisis Real (Kekontinuan Seragam Lipschitz, Teorema Rolle & Nilai Rata-rata, batas konkavitas kuat) dan mengujinya melalui simulasi Monte Carlo 600 replikasi terhadap 9 model regresi ML (Polinomial, Spline Kubik, k-NN, Decision Tree) menggunakan uji Wilcoxon berpasangan dan korelasi Kendall.",
    "approach_en": "Constructed a rigorous Real Analysis certification framework (Lipschitz continuity, Rolle & Mean Value Theorems, strong concavity perturbation bounds) and benchmarked 9 ML regression models across 600 Monte Carlo replications using paired Wilcoxon and Kendall rank tests.",
    "insight_id": "Membuktikan bahwa seleksi berbasis RMSE biasa gagal memenuhi syarat struktural fisis pada 6,33% replikasi (38/600), sedangkan protokol Seleksi Model Tersertifikasi memangkas laju kegagalan sebesar 84,2% menjadi hanya 1,00% (dan 0% pada skenario N=100 atau derau rendah) tanpa mengorbankan akurasi prediksi.",
    "insight_en": "Demonstrated that naive RMSE selection fails physical structural guarantees in 6.33% of replications (38/600), whereas our Certified Model Selection protocol cuts structural failures by 84.2% down to 1.00% (0% at N=100 or low-noise regimes) with zero loss in predictive RMSE.",
    "cv_bullets_id": "Memimpin perumusan kerangka sertifikasi matematis berbasis Analisis Real (Lipschitz, Rolle, MVT) dalam tim riset 3 orang untuk mengaudit keandalan struktural 9 model Machine Learning pada sistem sensor nonlinear.|Menurunkan tingkat kegagalan struktural pemilihan model sebesar 84,2% (dari 6,33% menjadi 1,00% pada 600 replikasi simulasi Monte Carlo) tanpa mengorbankan akurasi RMSE prediksi.",
    "cv_bullets_en": "Led the mathematical formulation of a Real Analysis certification framework (Lipschitz continuity, Rolle & Mean Value Theorems) in a 3-person team to audit 9 Machine Learning regression models on nonlinear sensor systems.|Cut structural model-selection failure rates by 84.2% (from 6.33% down to 1.00% across 600 Monte Carlo replications) without sacrificing predictive RMSE accuracy.",
    "tech_stack": "Python, Scikit-Learn, SciPy, Monte Carlo Simulation, Real Analysis, LaTeX",
    "github_repo": "",
    "live_url": "",
    "doc_url": "",
    "thumbnail_url": "/images/projects/sensor-nonlinear-real-analysis.svg",
    "featured_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "data",
    "sort_order": 3
  },
  {
    "slug": "karhutla-rda-modeling",
    "title_id": "Simulasi Numerik Penyebaran Kebakaran Lahan Gambut Kalimantan Tengah (Persamaan RDA 2D)",
    "title_en": "2D Reaction–Diffusion–Advection (RDA) Numerical Modeling of Central Kalimantan Peat Fires",
    "pillars": "Math, Storytelling",
    "period": "Nov 2026",
    "my_role_id": "Pemodel Matematika & Komputasi Geospasial — mengimplementasikan solver beda hingga (finite difference) 2D di Python, memproses data satelit meteorologi ERA5 & hotspot VIIRS NOAA-20, serta menyusun audit konsistensi kalibrasi parameter.",
    "my_role_en": "Mathematical & Geospatial Modeler — implemented the 2D finite-difference PDE solver in Python, processed ERA5 meteorological reanalysis and VIIRS NOAA-20 hotspot datasets, and conducted parameter-calibration consistency audits.",
    "problem_id": "Dinamika penyebaran api di lahan gambut Kalimantan Tengah dikendalikan secara simultan oleh transpor angin, difusi panas lokal, dan kelembapan tanah, sehingga membutuhkan pemodelan numerik berbasis fisika untuk mengestimasi area berisiko secara spasial.",
    "problem_en": "Peatland fire propagation in Central Kalimantan is jointly driven by atmospheric wind advection, thermal diffusion, and soil moisture, requiring physics-based spatial PDE modeling to evaluate spread dynamics accurately.",
    "approach_id": "Menyelesaikan Persamaan Diferensial Parsial Reaksi–Difusi–Adveksi (RDA) menggunakan skema Finite Difference (Euler eksplisit, adveksi upwind, dan difusi beda pusat) pada grid 0,03 derajat selama 720 langkah jam (1–30 September) dengan input angin ERA5 u100/v100, kelembapan tanah swvl1, dan validasi observasi hotspot VIIRS NOAA-20.",
    "approach_en": "Solved 2D Reaction–Diffusion–Advection (RDA) partial differential equations via Finite Difference schemes (explicit Euler, upwind advection, central diffusion) on a 0.03-degree grid across 720 hourly steps (1–30 September) driven by ERA5 u100/v100 wind, swvl1 soil moisture, and VIIRS NOAA-20 thermal hotspot validation.",
    "insight_id": "Mengkalibrasi koefisien adveksi angin (kappa) bersama parameter reaksi-difusi melalui grid search terstruktur serta merumuskan protokol audit rasterisasi hotspot agar evaluasi metrik spasial bebas dari bias pencampuran konfigurasi.",
    "insight_en": "Calibrated wind-advection coefficients (kappa) alongside reaction-diffusion parameters via structured grid search and established a rigorous spatial rasterization audit protocol for satellite hotspot validation.",
    "cv_bullets_id": "Membangun simulasi numerik Persamaan Diferensial Parsial Reaksi-Difusi-Adveksi (RDA) 2D menggunakan metode Finite Difference (upwind & central difference) selama 720 langkah jam pada domain lahan gambut Kalimantan Tengah.|Mengintegrasikan data meteorologi satelit ERA5 (angin u100/v100 & kelembapan tanah swvl1) dan deteksi termal VIIRS NOAA-20 pada grid 0,03 derajat untuk kalibrasi parameter adveksi angin.",
    "cv_bullets_en": "Built a 2D numerical Reaction-Diffusion-Advection (RDA) partial differential equation simulation in Python using Finite Difference schemes (upwind & central difference) across 720 hourly steps over Central Kalimantan peatlands.|Integrated ERA5 satellite meteorology (u100/v100 wind & swvl1 soil moisture) with VIIRS NOAA-20 thermal hotspots on a 0.03-degree grid for wind-advection parameter calibration.",
    "tech_stack": "Python, NumPy, Jupyter Notebook, Finite Difference PDE, ERA5 GRIB, VIIRS Geospatial",
    "github_repo": "pemodelan-matematika",
    "live_url": "",
    "doc_url": "",
    "thumbnail_url": "/images/projects/karhutla-rda-modeling.svg",
    "featured_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "data",
    "sort_order": 4
  },
  {
    "slug": "saku-sehat-gojek-case",
    "title_id": "Saku Sehat — Perancangan Produk (PRD) & Studi Kasus Bisnis Fintech Kesehatan Finansial Muda",
    "title_en": "Saku Sehat — Product Requirements (PRD) & Freemium Business Case for Youth Financial Wellness",
    "pillars": "Storytelling, Leadership, Teamwork",
    "period": "Apr 2026",
    "my_role_id": "Perancang Strategi Produk & Riset Pengguna (Proyek Tim Kolaboratif Inovasi Digital) — memetakan perilaku finansial mahasiswa kos & first jobber, merancang alur fitur preventif CekDulu AI & Cicilan Waras, serta menyusun model bisnis freemium-B2B.",
    "my_role_en": "Product Strategist & User Researcher (Collaborative Digital Innovation Team Project) — mapped student and first-jobber financial pain points, designed CekDulu AI & Cicilan Waras preventive workflows, and structured the ethical freemium-B2B business model.",
    "problem_id": "Kelompok usia muda (19–34 tahun) menyumbang 48,65% kredit macet pinjaman daring nasional akibat belanja impulsif dan ketiadaan alat bantu hitung yang menguji keamanan arus kas sebelum pengguna mengambil cicilan atau paylater.",
    "problem_en": "Young adults (ages 19–34) account for 48.65% of non-performing online loans nationally due to impulsive spending and passive expense trackers that record transactions only after cash flow is already compromised.",
    "approach_id": "Menyusun Product Requirements Document (PRD), empathy map, ekosistem 9 fitur preventif (CekDulu AI, Sisa Aman, Cicilan Waras, Mode Tanggal Tua), roadmap peluncuran MVP 12 bulan, serta skema monetisasi freemium (Rp9.000–Rp29.000/bulan) dan kemitraan literasi B2B kampus/korporasi.",
    "approach_en": "Developed a comprehensive Product Requirements Document (PRD), empathy map, 9-feature preventive architecture (CekDulu AI, Sisa Aman, Cicilan Waras, Mode Tanggal Tua), 12-month MVP roadmap, and tiered freemium pricing (IDR 9k–29k/month) paired with B2B campus/corporate literacy partnerships.",
    "insight_id": "Menggeser paradigma aplikasi keuangan dari pencatatan pasif menjadi intervensi keputusan pra-transaksi yang kontekstual, sekaligus membuktikan kelayakan model pendapatan berkelanjutan tanpa komisi afiliasi pinjol/paylater.",
    "insight_en": "Shifted personal-finance UX from passive post-purchase logging to contextual pre-transaction risk intervention while establishing a sustainable monetization model free from predatory lending commissions.",
    "cv_bullets_id": "Merancang Product Requirements Document (PRD), pemetaan pengguna, dan peta jalan peluncuran 12 bulan untuk konsep aplikasi kesehatan finansial preventif Saku Sehat (fitur CekDulu AI & simulasi risiko cicilan).|Merumuskan model bisnis hibrida freemium (segmen mahasiswa & first jobber) serta strategi kemitraan literasi B2B kampus-korporasi yang berkelanjutan tanpa ketergantungan komisi pinjaman konsumtif.",
    "cv_bullets_en": "Authored the Product Requirements Document (PRD), user empathy mapping, and 12-month MVP launch roadmap for Saku Sehat, a preventive youth financial-wellness concept featuring pre-purchase AI cash-flow checks (CekDulu AI).|Structured an ethical hybrid freemium pricing model (student & first-jobber tiers) alongside B2B campus/corporate financial-literacy partnerships independent of consumer lending commissions.",
    "tech_stack": "Product Strategy (PRD), Business Model Canvas, Financial Literacy Research, UX Mapping, Go-To-Market",
    "github_repo": "",
    "live_url": "",
    "doc_url": "",
    "thumbnail_url": "/images/projects/saku-sehat-gojek-case.svg",
    "featured_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "business, leadership",
    "sort_order": 5
  },
  {
    "slug": "smart-thermal-plate",
    "title_id": "Pemodelan PDE, Deret Fourier & Surrogate Machine Learning pada Smart Thermal Plate",
    "title_en": "PDE, Fourier Series & Machine Learning Surrogate Modeling for Smart Thermal Plates",
    "pillars": "Math, Teamwork",
    "period": "Jun 2026",
    "my_role_id": "Anggota Tim Pemodelan Matematika & Simulasi Python (Team-Based Project FMIPA UNS) — berkontribusi pada penurunan solusi analitik deret Fourier & metode karakteristik, simulasi numerik distribusi panas, dan evaluasi akurasi model surrogate ML.",
    "my_role_en": "Mathematical Modeling & Python Simulation Team Member (FMIPA UNS Team-Based Project) — contributed to analytical Fourier series and method-of-characteristics derivations, numerical heat-transfer simulations, and ML surrogate benchmarking.",
    "problem_id": "Densitas daya tinggi pada prosesor modern memicu distribusi panas tak seragam, getaran ekspansi termal, hingga risiko thermal runaway yang memerlukan prediksi lokasi hotspot cepat dan akurat.",
    "problem_en": "High power density in modern processors creates non-uniform heat flux, thermo-mechanical resonance, and thermal-runaway risks requiring rapid, accurate hotspot localization.",
    "approach_id": "Mengombinasikan ekspansi deret Fourier sinus, persamaan transport & relaksasi termal (Sturm–Liouville), persamaan Laplace 2D steady-state, dan simulasi blow-up nonlinier di Python untuk melatih model Machine Learning prediktif.",
    "approach_en": "Integrated Fourier sine series expansions, thermal transport & Sturm–Liouville relaxation PDEs, 2D steady-state Laplace equations, and nonlinear blow-up simulations in Python to train fast Machine Learning surrogate predictors.",
    "insight_id": "Memetakan kontribusi tiap mode eigen terhadap laju pendinginan pelat serta menunjukkan kemampuan model surrogate ML memprediksi profil suhu kesetimbangan dan gejala overheating secara efisien.",
    "insight_en": "Quantified eigenmode contributions to cooling rates and demonstrated efficient ML surrogate approximation of steady-state temperature fields and early overheating thresholds.",
    "cv_bullets_id": "Mengintegrasikan pemodelan Persamaan Diferensial Parsial (Deret Fourier, Sturm-Liouville, Laplace 2D) dengan simulasi numerik Python untuk menganalisis dinamika perpindahan panas dan titik hotspot pada smart thermal plate.|Membangun dan mengevaluasi model surrogate Machine Learning di atas data hasil simulasi analitik-numerik untuk mempercepat prediksi distribusi temperatur.",
    "cv_bullets_en": "Combined Partial Differential Equation modeling (Fourier sine series, Sturm-Liouville eigenmodes, 2D Laplace) with Python numerical simulations to analyze heat propagation and hotspots in smart thermal plates.|Trained and benchmarked Machine Learning surrogate models on analytical-numerical simulation outputs to accelerate temperature profile prediction.",
    "tech_stack": "Python, NumPy, Matplotlib, Scikit-Learn, Partial Differential Equations, Fourier Analysis",
    "github_repo": "",
    "live_url": "",
    "doc_url": "",
    "thumbnail_url": "/images/projects/smart-thermal-plate.svg",
    "featured_web": "TRUE",
    "show_in_cv": "FALSE",
    "cv_track": "data",
    "sort_order": 6
  }
];

const RAW_EXPERIENCES = [
  {
    "id": "exp-gsa",
    "role_id": "Google Student Ambassador",
    "role_en": "Google Student Ambassador",
    "organization": "Google Developers Indonesia",
    "type": "Representation",
    "period_id": "Agu 2025 – Des 2025",
    "period_en": "Aug 2025 – Dec 2025",
    "impact_metric": "Selected Cohort '25",
    "bullets_id": "Terpilih melalui seleksi tingkat nasional sebagai representasi mahasiswa Universitas Sebelas Maret dalam ekosistem Google Developers (ID: GSAID25695).|Merancang dan memfasilitasi lokakarya praktis 'G2G: Gemini Go to Growth' bagi 20+ mahasiswa Matematika mengenai teknik prompt engineering terstruktur untuk alur kerja analitik dan debugging pemrograman.|Mengembangkan kampanye edukasi digital seputar pemanfaatan kecerdasan buatan (AI) yang produktif dan beretika guna meningkatkan literasi teknologi kampus.",
    "bullets_en": "Selected through a competitive national cohort to represent Universitas Sebelas Maret within the Google Developers student ecosystem (ID: GSAID25695).|Designed and facilitated the hands-on 'G2G: Gemini Go to Growth' workshop for 20+ Mathematics students on structured prompt engineering for analytical workflows and code debugging.|Produced digital educational campaigns on responsible AI adoption and ethical technology literacy across campus communities.",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 1
  },
  {
    "id": "exp-novo",
    "role_id": "Head of Division Event Project",
    "role_en": "Head of Division — Event Project",
    "organization": "Novo Club Batch 4 (by ParagonCorp)",
    "type": "Leadership",
    "period_id": "Nov 2026 – Sekarang",
    "period_en": "Nov 2026 – Present",
    "impact_metric": "Head of Division",
    "bullets_id": "Memimpin perumusan peta jalan (roadmap) strategis dan kerangka indikator keberhasilan divisi Event Project selama satu periode kepengurusan komunitas kepemimpinan nasional binaan ParagonCorp.|Mengoordinasikan tim lintas fungsi mulai dari pengembangan konsep proyek berdampak sosial, penyusunan Rencana Anggaran Biaya (RAB), hingga kesiapan teknis dan evaluasi pelaksanaan acara.",
    "bullets_en": "Spearhead the strategic program roadmap and KPI framework for the Event Project division across a full leadership term within ParagonCorp's national student leadership community.|Direct cross-functional team execution spanning social-impact event conceptualization, tactical budget planning (RAB), technical readiness, and post-event evaluation.",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 2
  },
  {
    "id": "exp-lpm-riset",
    "role_id": "Staf Redaksi Riset & Analis Data Kuantitatif",
    "role_en": "Research Editorial Staff & Quantitative Data Analyst",
    "organization": "LPM Kentingan Universitas Sebelas Maret",
    "type": "Research",
    "period_id": "Nov 2025 – Nov 2026",
    "period_en": "Nov 2025 – Nov 2026",
    "impact_metric": "n=157 Campus Survey",
    "bullets_id": "Merancang metodologi survei primer mixed-methods menggunakan rumus Slovin atas populasi 40.000+ mahasiswa aktif UNS serta menganalisis 157 responden berskala Likert untuk laporan evaluasi kebijakan institusi (Edisi Khusus XIV).|Menganalisis dokumen publik, statistik resmi, dan wawancara sumber primer untuk menulis artikel jurnalisme berbasis data yang objektif dan terverifikasi.|Berkolaborasi bersama tim redaksi dalam menentukan prioritas isu strategis kampus maupun perkotaan serta menjaga ketepatan jadwal penerbitan.",
    "bullets_en": "Designed a campus-wide mixed-methods survey using Slovin sampling over a 40,000+ student population and analyzed 157 Likert-scale responses for an institutional policy evaluation report (Special Edition XIV).|Audited public documents, official statistics, and primary-source interviews to author structured, fact-checked investigative and data-journalism pieces.|Collaborated across editorial desks to prioritize high-urgency campus and urban issues while maintaining publication deadlines.",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 3
  },
  {
    "id": "exp-fls",
    "role_id": "Koordinator Divisi Acara",
    "role_en": "Event Division Coordinator",
    "organization": "Future Leader School (FLS) 2025",
    "type": "Leadership",
    "period_id": "Apr 2025 – Nov 2025",
    "period_en": "Apr 2025 – Nov 2025",
    "impact_metric": "90% Satisfaction · 70+ Attendees",
    "bullets_id": "Memimpin perencanaan konsep, penyusunan timeline end-to-end, dan eksekusi program kepemimpinan bagi 70+ peserta hingga meraih 90% tingkat kepuasan evaluasi peserta.|Mengelola komunikasi dan keselarasan program bersama pemangku kepentingan eksternal yang mencakup pembicara, mitra kolaborasi, serta vendor operasional.|Mengendalikan manajemen lapangan (on-site management) dan mitigasi risiko taktis secara adaptif demi menjamin kelancaran seluruh rangkaian acara.",
    "bullets_en": "Led end-to-end event conceptualization, timeline planning, and execution for a 70+ participant leadership program, achieving a 90% participant satisfaction score.|Managed external stakeholder communications across keynote speakers, community partners, and operational vendors to ensure program alignment.|Directed real-time on-site operations and rapid risk mitigation under pressure to sustain seamless session flow.",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 4
  },
  {
    "id": "exp-marka-2026",
    "role_id": "Staf Divisi Acara & Koordinator Lapangan",
    "role_en": "Event Strategist & Field Operations Lead",
    "organization": "Masa Rekrutmen Anggota (MARKA) LPM Kentingan 2026",
    "type": "Committee",
    "period_id": "Jul 2026 – Nov 2026",
    "period_en": "Jul 2026 – Nov 2026",
    "impact_metric": "20+ Cross-Div Team · 100+ Applicants",
    "bullets_id": "Merancang dan mengeksekusi konsep strategis rangkaian rekrutmen serta diklat yang sukses menjaring partisipasi 100+ pendaftar mahasiswa.|Memimpin koordinasi lapangan bagi 20+ anggota panitia lintas divisi melalui panduan rundown dan matriks operasional terpadu untuk meminimalkan hambatan teknis.|Merumuskan Rencana Anggaran Biaya (RAB) divisi secara taktis guna mengoptimalkan alokasi dana operasional tanpa mengurangi kualitas acara.",
    "bullets_en": "Designed and executed the strategic recruitment and training program structure that attracted and facilitated 100+ student applicants.|Coordinated 20+ cross-divisional committee members on execution days using integrated operational matrices and precision rundowns.|Formulated tactical division budgets (RAB) to optimize cost efficiency without compromising program quality.",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "leadership, business",
    "sort_order": 5
  },
  {
    "id": "exp-ucf",
    "role_id": "Koordinator Divisi Kurikulum",
    "role_en": "Curriculum Division Coordinator",
    "organization": "UNS Career Festival 2025",
    "type": "Leadership",
    "period_id": "Apr 2025 – Jun 2025",
    "period_en": "Apr 2025 – Jun 2025",
    "impact_metric": "Curriculum & Trend Research",
    "bullets_id": "Melakukan riset tren rekrutmen industri dan analisis kebutuhan audiens untuk merumuskan topik seminar persiapan karier yang relevan bagi mahasiswa.|Memimpin tim staf dalam menyusun kerangka materi seminar dan panduan pembicara (TOR) agar berimbang antara landasan konseptual dan wawasan praktis industri.",
    "bullets_en": "Researched industry hiring trends and student competency needs to formulate high-relevance career seminar topics.|Led a team of curriculum staff in developing speaker Terms of Reference (TOR) and session outlines balancing academic depth with practical industry insights.",
    "show_in_web": "TRUE",
    "show_in_cv": "FALSE",
    "cv_track": "leadership, business",
    "sort_order": 6
  },
  {
    "id": "exp-kjw",
    "role_id": "Staf Divisi Acara & PIC Peserta Nasional",
    "role_en": "Event Staff & National Participant PIC",
    "organization": "Kentingan Journalism Week (KJW) 2026",
    "type": "Committee",
    "period_id": "Feb 2026 – Mei 2026",
    "period_en": "Feb 2026 – May 2026",
    "impact_metric": "100+ Entries Audited",
    "bullets_id": "Mengelola basis data pendaftaran dan memverifikasi kelengkapan dokumen administrasi atas 100+ karya perlombaan jurnalistik tingkat nasional.|Bertindak sebagai narahubung utama (PIC) dalam mengoordinasikan komunikasi teknis antara 50+ peserta aktif dengan panitia inti di seluruh rangkaian kompetisi.",
    "bullets_en": "Managed registration databases and audited administrative compliance across 100+ national journalism competition submissions.|Acted as primary Point of Contact (PIC) coordinating technical communication between 50+ active competitors and the core committee.",
    "show_in_web": "FALSE",
    "show_in_cv": "TRUE",
    "cv_track": "data",
    "sort_order": 7
  },
  {
    "id": "exp-upgrading-himatika",
    "role_id": "Koordinator Divisi Acara",
    "role_en": "Event Division Coordinator",
    "organization": "Upgrading HIMATIKA FMIPA UNS 2025",
    "type": "Leadership",
    "period_id": "Apr 2025 – Mei 2025",
    "period_en": "Apr 2025 – May 2025",
    "impact_metric": "90% Satisfaction · 50+ Staff",
    "bullets_id": "Memimpin tim dalam merancang dan menyelenggarakan program peningkatan kapasitas bagi 50+ pengurus HIMATIKA hingga mencapai ~90% kepuasan peserta.|Menyusun jadwal operasional kegiatan serta mengambil keputusan cepat di lapangan untuk meminimalkan kendala teknis.",
    "bullets_en": "Led event planning and execution for a capacity-building program serving 50+ HIMATIKA board members, achieving ~90% participant satisfaction.|Structured operational schedules and executed agile on-site problem-solving to minimize technical disruptions.",
    "show_in_web": "FALSE",
    "show_in_cv": "FALSE",
    "cv_track": "leadership",
    "sort_order": 8
  },
  {
    "id": "exp-fim",
    "role_id": "Staf Divisi Infografis & Master of Ceremony",
    "role_en": "Infographic Competition Staff & Master of Ceremony",
    "organization": "Festival Ilmiah Mahasiswa (FIM) UNS 2025",
    "type": "Committee",
    "period_id": "Sep 2024 – Apr 2025",
    "period_en": "Sep 2024 – Apr 2025",
    "impact_metric": "100+ Infographics Verified",
    "bullets_id": "Mengorganisir alur pendaftaran dan memvalidasi akurasi data dari 100+ karya infografis mahasiswa.|Memandu kegiatan Technical Meeting sebagai Master of Ceremony (MC) serta mengeksekusi strategi penyebaran informasi lomba melalui kanal digital mahasiswa.",
    "bullets_en": "Organized registration workflows and verified submission metadata across 100+ student infographic entries.|Hosted the official Technical Meeting as Master of Ceremony (MC) and executed multi-channel digital outreach to boost participation.",
    "show_in_web": "FALSE",
    "show_in_cv": "FALSE",
    "cv_track": "data, business",
    "sort_order": 9
  },
  {
    "id": "exp-bem-fmipa",
    "role_id": "Staf Kementerian Pengembangan Sumber Daya Mahasiswa (PSDM)",
    "role_en": "Human Resource Development (PSDM) Ministry Staff",
    "organization": "BEM FMIPA Universitas Sebelas Maret 2025",
    "type": "Leadership",
    "period_id": "Mar 2025 – Des 2025",
    "period_en": "Mar 2025 – Dec 2025",
    "impact_metric": "Cross-Association Synergy",
    "bullets_id": "Menjalin koordinasi aktif bersama himpunan mahasiswa lintas program studi di FMIPA UNS dalam menyelaraskan isu kaderisasi dan pengembangan kapasitas mahasiswa.|Memfasilitasi komunikasi lintas kementerian dan menyampaikan presentasi publik dalam program kerja pengembangan organisasi.",
    "bullets_en": "Maintained active coordination across departmental student associations within FMIPA UNS to align student leadership development programs.|Facilitated cross-ministry execution and delivered clear public presentations during faculty-wide organizational initiatives.",
    "show_in_web": "FALSE",
    "show_in_cv": "FALSE",
    "cv_track": "leadership",
    "sort_order": 10
  },
  {
    "id": "exp-himatika-bkl",
    "role_id": "Staf Biro Konsolidasi Lembaga",
    "role_en": "Institutional Consolidation Bureau Staff",
    "organization": "HIMATIKA FMIPA UNS 2025",
    "type": "Leadership",
    "period_id": "Jan 2025 – Des 2025",
    "period_en": "Jan 2025 – Dec 2025",
    "impact_metric": "Organizational Diagnostics",
    "bullets_id": "Menganalisis kinerja dan pola koordinasi antarbidang di HIMATIKA UNS untuk memetakan area perbaikan tata kelola organisasi.|Memfasilitasi forum diskusi internal pengurus guna merumuskan solusi kolaboratif atas kendala pelaksanaan program kerja.",
    "bullets_en": "Analyzed cross-departmental performance and coordination structures within HIMATIKA UNS to identify organizational improvement areas.|Facilitated internal board forums to co-develop actionable solutions for program execution bottlenecks.",
    "show_in_web": "FALSE",
    "show_in_cv": "FALSE",
    "cv_track": "leadership",
    "sort_order": 11
  },
  {
    "id": "exp-pkkmb-fmipa",
    "role_id": "Staf Divisi Personalia dan Quality Control (QC)",
    "role_en": "Personnel & Quality Control (QC) Staff",
    "organization": "PKKMB FMIPA Universitas Sebelas Maret 2025",
    "type": "Committee",
    "period_id": "Jun 2025 – Okt 2025",
    "period_en": "Jun 2025 – Oct 2025",
    "impact_metric": "QC & Team Engagement",
    "bullets_id": "Mengawasi dan mengevaluasi indikator kinerja panitia PKKMB FMIPA 2025 secara proaktif guna memitigasi risiko operasional.|Merancang kegiatan internal penguatan keterikatan tim (team engagement) dan mengelola eksekusi rapat koordinasi besar panitia.",
    "bullets_en": "Monitored and evaluated committee performance indicators proactively to mitigate operational risks during faculty freshman orientation.|Designed internal team-engagement initiatives and coordinated major plenary committee assemblies.",
    "show_in_web": "FALSE",
    "show_in_cv": "FALSE",
    "cv_track": "leadership",
    "sort_order": 12
  }
];

const RAW_PUBLICATIONS = [
  {
    "id": "pub-01",
    "title_id": "Transportologi Gelar Festival Keselamatan Jalan di Surakarta Imbas Lonjakan Kecelakaan Anak Muda",
    "title_en": "Transportologi Launches Solo Road Safety Festival Amid Surge in Youth Traffic Accidents",
    "category": "Research Journalism",
    "publisher": "LPM Kentingan UNS",
    "date": "Okt 2026",
    "summary_id": "Liputan jurnalisme berbasis data yang membedah catatan Satlantas Polresta Surakarta (51% korban kecelakaan adalah anak muda, melonjak >30% YoY), temuan rating keselamatan jalan bintang-1 iRAP di depan sekolah, serta pemetaan titik bahaya oleh 300 siswa untuk rekomendasi kebijakan Pemkot Surakarta.",
    "summary_en": "Data-driven journalistic report examining Surakarta traffic police records (51% youth accident victims, >30% YoY surge), iRAP 1-star school-zone hazard ratings, and participatory road-risk mapping by 300 students for municipal infrastructure reform.",
    "link_url": "",
    "show_in_web": "TRUE",
    "sort_order": 1
  },
  {
    "id": "pub-02",
    "title_id": "Evaluasi Kuantitatif Efektivitas Kebijakan Kampus melalui Survei Primer Mahasiswa (Edisi Khusus XIV)",
    "title_en": "Quantitative Campus Policy Evaluation via Primary Student Survey (Special Edition XIV)",
    "category": "Analytical Essay",
    "publisher": "Redaksi Riset LPM Kentingan UNS",
    "date": "Mei 2026",
    "summary_id": "Riset analitis mixed-methods menggunakan penarikan sampel rumus Slovin atas populasi 40.000+ mahasiswa aktif UNS (n=157 responden skala Likert) untuk menerjemahkan distribusi sentimen dan partisipasi mahasiswa menjadi laporan evaluasi kebijakan institusi.",
    "summary_en": "Mixed-methods analytical study applying Slovin sampling across a 40,000+ active student population (n=157 Likert-scale respondents) to translate student sentiment distributions into an evidence-based institutional policy evaluation.",
    "link_url": "",
    "show_in_web": "TRUE",
    "sort_order": 2
  },
  {
    "id": "pub-03",
    "title_id": "G2G: Gemini Go to Growth — Modul Prompt Engineering Analitik & Etika AI bagi Mahasiswa Matematika",
    "title_en": "G2G: Gemini Go to Growth — Analytical Prompt Engineering & Ethical AI Literacy Module",
    "category": "AI & Tech Advocacy",
    "publisher": "Google Student Ambassador (Google Developers)",
    "date": "Nov 2025",
    "summary_id": "Materi lokakarya praktis dan kampanye edukasi digital yang memandu mahasiswa menyusun kerangka prompt terstruktur di Gemini AI untuk eksplorasi konsep matematika lanjut, verifikasi logika algoritma, serta penggunaan AI yang etis.",
    "summary_en": "Hands-on workshop module and digital advocacy campaign guiding Mathematics students to structure precision Gemini AI prompts for advanced mathematical reasoning, code debugging, and responsible AI usage.",
    "link_url": "",
    "show_in_web": "TRUE",
    "sort_order": 3
  },
  {
    "id": "pub-04",
    "title_id": "Infografis Literasi Fintech: Risiko Kredit Macet Usia Produktif & Mitigasi Pinjol Ilegal",
    "title_en": "Fintech Literacy Infographic: Youth Default Risks & Illegal Online Lending Safeguards",
    "category": "Data Infographic",
    "publisher": "GFest 2026 — Riset Literasi Keuangan Digital",
    "date": "Agu 2026",
    "summary_id": "Visualisasi cerita data yang mengangkat statistik OJK & Satgas PASTI (48,65% kredit macet pinjaman daring berasal dari kelompok usia 19–34 tahun; pemblokiran 951 entitas pinjol ilegal Q1 2026) beserta edukasi batas akses data CAMILAN.",
    "summary_en": "Visual data storytelling piece unpacking OJK & Satgas PASTI statistics (48.65% of non-performing online loans concentrated in ages 19–34; 951 illegal lenders blocked in Q1 2026) paired with CAMILAN consumer data-privacy guidelines.",
    "link_url": "",
    "show_in_web": "TRUE",
    "sort_order": 4
  }
];

const RAW_CERTIFICATIONS = [
  {
    "id": "cert-01",
    "name_id": "Belajar Dasar Structured Query Language (SQL)",
    "name_en": "Structured Query Language (SQL) Fundamentals",
    "issuer": "Dicoding Indonesia",
    "issue_date": "Jul 2026",
    "credential_id": "MRZMW9V7LPYQ",
    "credential_url": "https://www.dicoding.com/certificates/MRZMW9V7LPYQ",
    "skill_tags": "SQL, Relational Database, DDL & DML, Data Querying",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 1
  },
  {
    "id": "cert-02",
    "name_id": "Belajar Dasar Data Science",
    "name_en": "Data Science Fundamentals",
    "issuer": "Dicoding Indonesia (Google Developers Authorized Training Partner)",
    "issue_date": "Jul 2026",
    "credential_id": "JMZVOKE2QXN9",
    "credential_url": "https://www.dicoding.com/certificates/JMZVOKE2QXN9",
    "skill_tags": "Data Science, Exploratory Data Analysis, Machine Learning, Statistical Analysis",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 2
  },
  {
    "id": "cert-03",
    "name_id": "Google Student Ambassador — Selected Cohort 2025",
    "name_en": "Google Student Ambassador — 2025 Selected Cohort",
    "issuer": "Google Developers Indonesia",
    "issue_date": "Agu 2025",
    "credential_id": "GSAID25695",
    "credential_url": "",
    "skill_tags": "AI Ethics, Gemini AI Prompting, Tech Advocacy, Public Speaking",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "all",
    "sort_order": 3
  },
  {
    "id": "cert-04",
    "name_id": "Novo Club Batch 4 — Selected Leadership & Sociopreneur Track",
    "name_en": "Novo Club Batch 4 — Selected Leadership & Sociopreneur Track",
    "issuer": "ParagonCorp",
    "issue_date": "Apr 2026",
    "credential_id": "",
    "credential_url": "",
    "skill_tags": "Strategic Leadership, Sociopreneurship, Project Management, Cross-Functional Collaboration",
    "show_in_web": "TRUE",
    "show_in_cv": "TRUE",
    "cv_track": "business, leadership",
    "sort_order": 4
  }
];

export function buildPortfolioProfile(rows: RawProfileRow[]): PortfolioProfile {
  const map = new Map<string, { id: string; en: string }>();
  for (const row of rows) {
    const key = row.key.trim();
    if (!key) continue;
    map.set(key, {
      id: row.value_id,
      en: row.value_en || row.value_id,
    });
  }

  const pick = (key: string, defaultId = "", defaultEn = defaultId) =>
    map.get(key) ?? { id: defaultId, en: defaultEn };

  const knownKeys = new Set([
    "full_name",
    "headline",
    "role_positioning",
    "subheadline",
    "availability_badge",
    "bio_short",
    "about_title",
    "about_narrative",
    "cv_summary_all",
    "cv_summary_data",
    "cv_summary_leadership",
    "credentials_bar",
    "location_public",
    "email",
    "linkedin_url",
    "github_url",
    "instagram_url",
    "education_uni",
    "education_major",
    "education_period",
    "education_hs",
    "education_hs_period",
  ]);

  const extra: Record<string, { id: string; en: string }> = {};
  for (const [key, val] of map.entries()) {
    if (!knownKeys.has(key)) {
      extra[key] = val;
    }
  }

  return {
    full_name: pick("full_name", "Mohamad Nur Rohman"),
    headline: pick(
      "headline",
      "Pemimpin Analitis & Pencerita Data",
      "Analytical Leader & Data Storyteller"
    ),
    role_positioning: pick(
      "role_positioning",
      "Pemecah Masalah Analitis · Wawasan Data & Bisnis · Pemimpin Kolaboratif",
      "Analytical Problem-Solver · Data & Business Insights · Collaborative Leader"
    ),
    subheadline: pick(
      "subheadline",
      "Menjembatani Logika Matematika, Data Storytelling, dan Kepemimpinan Kolaboratif untuk Memecahkan Masalah Nyata.",
      "Where Mathematical Logic Meets Clear Storytelling & Collaborative Leadership."
    ),
    availability_badge: pick(
      "availability_badge",
      "Terbuka untuk Magang: Data & Business Analytics · Strategi Produk/Proyek · Management Trainee",
      "Open for Internship: Data & Business Analytics · Product/Project Strategy · Management Trainee"
    ),
    bio_short: pick("bio_short"),
    about_title: pick(
      "about_title",
      "Berpikir Terstruktur dengan Logika, Bergerak Bersama Tim",
      "Thinking in Equations, Leading with Empathy"
    ),
    about_narrative: pick("about_narrative"),
    cv_summary_all: pick("cv_summary_all"),
    cv_summary_data: pick("cv_summary_data"),
    cv_summary_leadership: pick("cv_summary_leadership"),
    credentials_bar: pick(
      "credentials_bar",
      "Matematika @ UNS · Google Student Ambassador 2025 · Head of Division @ Novo Club · LPM Kentingan",
      "Mathematics @ UNS · Google Student Ambassador 2025 · Head of Division @ Novo Club · LPM Kentingan"
    ),
    location_public: pick(
      "location_public",
      "Surakarta, Jawa Tengah",
      "Surakarta, Central Java, Indonesia"
    ),
    email: pick("email", "nurrhmn2084@gmail.com").id,
    linkedin_url: pick(
      "linkedin_url",
      "https://www.linkedin.com/in/nurrohman2084"
    ).id,
    github_url: pick("github_url", "https://github.com/nur-rohman2084").id,
    instagram_url: pick(
      "instagram_url",
      "https://www.instagram.com/nurrohman.mnr/?hl=id"
    ).id,
    education_uni: pick("education_uni", "Universitas Sebelas Maret (UNS)"),
    education_major: pick(
      "education_major",
      "Sarjana Matematika (S1) — FMIPA",
      "Bachelor of Science in Mathematics — FMIPA"
    ),
    education_period: pick(
      "education_period",
      "Agu 2024 – Sekarang",
      "Aug 2024 – Present"
    ),
    education_hs: pick(
      "education_hs",
      "MAN 1 Tegal — Matematika dan Ilmu Pengetahuan Alam (MIPA)",
      "MAN 1 Tegal — Mathematics and Natural Sciences (MIPA)"
    ),
    education_hs_period: pick(
      "education_hs_period",
      "Jul 2020 – Mei 2023",
      "Jul 2020 – May 2023"
    ),
    extra,
  };
}

export const FALLBACK_PROFILE: PortfolioProfile = buildPortfolioProfile(
  FALLBACK_RAW_PROFILE_ROWS
);

export const FALLBACK_SKILLS: PillarSkill[] = RAW_SKILLS.map((row) =>
  RawPillarSkillRowSchema.parse(row)
).sort((a, b) => a.sortOrder - b.sortOrder);

export const FALLBACK_CASE_STUDIES: CaseStudy[] = RAW_CASE_STUDIES.map((row) =>
  RawCaseStudyRowSchema.parse(row)
).sort((a, b) => a.sortOrder - b.sortOrder);

export const FALLBACK_EXPERIENCES: ExperienceItem[] = RAW_EXPERIENCES.map(
  (row) => RawExperienceRowSchema.parse(row)
).sort((a, b) => a.sortOrder - b.sortOrder);

export const FALLBACK_PUBLICATIONS: StoryPublication[] = RAW_PUBLICATIONS.map(
  (row) => RawStoryPublicationRowSchema.parse(row)
).sort((a, b) => a.sortOrder - b.sortOrder);

export const FALLBACK_CERTIFICATIONS: CertificationItem[] =
  RAW_CERTIFICATIONS.map((row) => RawCertificationRowSchema.parse(row)).sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

export const FALLBACK_GITHUB_REPOS: GitHubLabRepo[] = [
  {
    "id": 1001,
    "name": "pemodelan-matematika",
    "displayTitle": "Pemodelan Matematika — Karhutla RDA 2D",
    "description": "Numerical 2D Reaction–Diffusion–Advection (RDA) PDE simulation for Central Kalimantan peatland fire spread using ERA5 wind/soil-moisture & VIIRS satellite hotspots.",
    "htmlUrl": "https://github.com/nur-rohman2084/pemodelan-matematika",
    "homepageUrl": null,
    "primaryLanguage": "Jupyter Notebook",
    "topics": [
      "portfolio",
      "portfolio-featured",
      "math-modeling",
      "geospatial"
    ],
    "starsCount": 0,
    "updatedAt": "2026-11-04T09:19:14Z",
    "isFeaturedRepo": true
  },
  {
    "id": 1002,
    "name": "arsip1.0",
    "displayTitle": "Archive Academy — Gamified EdTech Platform",
    "description": "Full-stack gamified archiving learning platform built with React, Express.js REST API, and SQLite featuring an interactive 8-turret student map and teacher analytics dashboard.",
    "htmlUrl": "https://github.com/nur-rohman2084/arsip1.0",
    "homepageUrl": "https://folder-baru-git-main-mee-eb0b.vercel.app",
    "primaryLanguage": "TypeScript",
    "topics": [
      "portfolio",
      "web-app",
      "edtech"
    ],
    "starsCount": 0,
    "updatedAt": "2026-11-06T03:47:33Z",
    "isFeaturedRepo": false
  },
  {
    "id": 1003,
    "name": "datsa",
    "displayTitle": "Datsa — Household Power & Tariff ML Estimator",
    "description": "Python & Scikit-Learn linear regression web application predicting household electrical load and tariff classification across appliance usage features.",
    "htmlUrl": "https://github.com/nur-rohman2084/datsa",
    "homepageUrl": null,
    "primaryLanguage": "Python",
    "topics": [
      "portfolio",
      "machine-learning",
      "data-analytics"
    ],
    "starsCount": 0,
    "updatedAt": "2026-11-09T07:13:37Z",
    "isFeaturedRepo": false
  }
];

export function getFallbackPortfolioBundle(): PortfolioDataBundle {
  return {
    profile: FALLBACK_PROFILE,
    skills: FALLBACK_SKILLS,
    caseStudies: FALLBACK_CASE_STUDIES,
    experiences: FALLBACK_EXPERIENCES,
    publications: FALLBACK_PUBLICATIONS,
    certifications: FALLBACK_CERTIFICATIONS,
    githubRepos: FALLBACK_GITHUB_REPOS,
    diagnostics: {
      sheets: "fallback",
      github: "fallback",
      liveTabsLoaded: [],
      skippedInvalidRows: 0,
      fetchedAt: new Date().toISOString(),
    },
  };
}
