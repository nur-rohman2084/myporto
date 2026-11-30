"use client";

import { useLanguage } from "@/context/LanguageContext";

interface CaseStudyVisualProps {
  slug: string;
}

/**
 * Renders crisp, authentic analytical micro-visualizations inside each Case Study
 * `.glass-inner-stage` preview box so recruiters immediately see real quantitative output.
 */
export function CaseStudyVisual({ slug }: CaseStudyVisualProps) {
  const { t } = useLanguage();

  if (slug === "visbi-marketing-bi") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-800 shadow-2xs">
            Power BI · Star-Schema
          </span>
          <span className="font-mono text-xs font-bold text-emerald-800">
            SEO 4.46x ROAS
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 px-1">
          {[
            { label: "SEO Search", val: "4.46x", width: "92%", color: "bg-indigo-600" },
            { label: "IG Organic", val: "3.16x", width: "68%", color: "bg-violet-600" },
            { label: "Email CRM", val: "1.85x", width: "44%", color: "bg-sky-600" },
            { label: "Paid Ads", val: "0.01x", width: "8%", color: "bg-rose-500" },
          ].map((bar) => (
            <div key={bar.label} className="flex items-center gap-2 text-xs">
              <span className="w-20 shrink-0 font-medium text-slate-700">
                {bar.label}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/85">
                <div
                  className={`h-full rounded-full ${bar.color}`}
                  style={{ width: bar.width }}
                />
              </div>
              <span className="w-10 text-right font-mono font-semibold text-slate-900">
                {bar.val}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-700">
          <span>{t("26.000 Log Web", "26,000 Web Logs")}</span>
          <span className="font-mono font-semibold text-amber-800">
            {t("75% Drop View→Cart", "75% View→Cart Drop")}
          </span>
        </div>
      </div>
    );
  }

  if (slug === "ipm-clustering-streamlit") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-800 shadow-2xs">
            {t("K-Means · 38 Provinsi", "K-Means · 38 Provinces")}
          </span>
          <span className="font-mono text-xs font-bold text-slate-900">
            {t("3 Zona IPM", "3 Welfare Zones")}
          </span>
        </div>
        <svg
          viewBox="0 0 240 88"
          className="my-2 h-22 w-full rounded-2xl bg-white/85 p-2"
          aria-hidden="true"
        >
          <line x1="20" y1="72" x2="225" y2="72" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="20" y1="12" x2="20" y2="72" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="46" cy="60" r="5" fill="#EA580C" fillOpacity="0.85" />
          <circle cx="58" cy="56" r="4.5" fill="#EA580C" fillOpacity="0.85" />
          <circle cx="52" cy="65" r="4" fill="#EA580C" fillOpacity="0.85" />
          <circle cx="112" cy="42" r="5" fill="#4F46E5" fillOpacity="0.85" />
          <circle cx="126" cy="38" r="5.5" fill="#4F46E5" fillOpacity="0.85" />
          <circle cx="138" cy="45" r="4.5" fill="#4F46E5" fillOpacity="0.85" />
          <circle cx="120" cy="49" r="4" fill="#4F46E5" fillOpacity="0.85" />
          <circle cx="192" cy="22" r="5.5" fill="#059669" fillOpacity="0.9" />
          <circle cx="206" cy="18" r="6" fill="#059669" fillOpacity="0.9" />
          <circle cx="182" cy="27" r="4.5" fill="#059669" fillOpacity="0.9" />
          <path
            d="M 38 64 Q 120 44 212 16"
            fill="none"
            stroke="#64748B"
            strokeDasharray="3 3"
            strokeWidth="1.5"
          />
        </svg>
        <div className="flex items-center justify-between text-xs text-slate-700">
          <span>BPS 2025 (RLS · HLS · UHH)</span>
          <span className="font-mono font-semibold text-indigo-800">
            Streamlit + Plotly
          </span>
        </div>
      </div>
    );
  }

  if (slug === "sensor-nonlinear-real-analysis") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-800 shadow-2xs">
            {t("Analisis Real · 9 Model ML", "Real Analysis · 9 ML Models")}
          </span>
          <span className="font-mono text-xs font-bold text-emerald-800">
            {t("-84,2% Gagal", "-84.2% Failure")}
          </span>
        </div>
        <svg
          viewBox="0 0 240 88"
          className="my-2 h-22 w-full rounded-2xl bg-white/85 p-2"
          aria-hidden="true"
        >
          <line
            x1="18"
            y1="38"
            x2="224"
            y2="38"
            stroke="#D97706"
            strokeDasharray="3 3"
            strokeWidth="1.2"
          />
          <path
            d="M 20 74 C 52 50, 74 36, 98 28 C 122 20, 136 10, 154 24 C 172 38, 192 16, 220 34"
            fill="none"
            stroke="#FB7185"
            strokeWidth="1.8"
          />
          <path
            d="M 20 74 C 65 36, 118 16, 152 16 C 182 16, 204 24, 220 32"
            fill="none"
            stroke="#4338CA"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="152" cy="16" r="4" fill="#4338CA" />
          <circle cx="83" cy="38" r="3.5" fill="#D97706" />
        </svg>
        <div className="flex items-center justify-between text-xs text-slate-700">
          <span>{t("600 Uji Monte Carlo", "600 Monte Carlo Runs")}</span>
          <span className="font-mono font-semibold text-slate-800">
            Lipschitz &amp; MVT
          </span>
        </div>
      </div>
    );
  }

  if (slug === "karhutla-rda-modeling") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-800 shadow-2xs">
            2D RDA PDE · 0.03° Grid
          </span>
          <span className="font-mono text-xs font-bold text-slate-900">
            720h ERA5
          </span>
        </div>
        <svg
          viewBox="0 0 240 88"
          className="my-2 h-22 w-full rounded-2xl bg-white/85 p-2"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="hotspotGlow" cx="55%" cy="52%" r="42%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.78" />
              <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.0" />
            </radialGradient>
          </defs>
          <rect x="16" y="10" width="208" height="68" rx="8" fill="#F8FAFC" />
          <ellipse cx="132" cy="45" rx="68" ry="28" fill="url(#hotspotGlow)" />
          <ellipse
            cx="138"
            cy="43"
            rx="38"
            ry="16"
            fill="none"
            stroke="#C2410C"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <path d="M 38 60 L 62 50" stroke="#4338CA" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 58 49 L 62 50 L 60 54" fill="none" stroke="#4338CA" strokeWidth="1.6" />
          <path d="M 46 34 L 70 24" stroke="#4338CA" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 66 23 L 70 24 L 68 28" fill="none" stroke="#4338CA" strokeWidth="1.6" />
          <path d="M 172 58 L 196 48" stroke="#4338CA" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="flex items-center justify-between text-xs text-slate-700">
          <span>{t("Angin & Kelembapan ERA5", "ERA5 Wind & Moisture")}</span>
          <span className="font-mono font-semibold text-amber-800">
            VIIRS NOAA-20
          </span>
        </div>
      </div>
    );
  }

  if (slug === "saku-sehat-gojek-case") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-xs font-semibold text-violet-800 shadow-2xs">
            PRD · Youth Fintech
          </span>
          <span className="font-mono text-xs font-bold text-emerald-800">
            CekDulu AI
          </span>
        </div>
        <div className="my-2 px-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800">
              {t("Uji Arus Kas Pra-Transaksi", "Pre-Purchase Cashflow Check")}
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-xs font-bold text-emerald-800">
              SAFE · 82/100
            </span>
          </div>
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white/90">
            <div className="h-full w-[82%] rounded-full bg-indigo-600" />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs text-slate-700">
            <span>{t("Napas Kas: +19 Hari", "Runway: +19 Days")}</span>
            <span className="font-mono font-medium text-slate-800">
              {t("0% Afiliasi Pinjol", "0% Loan Affiliate")}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-slate-700">
          <span>{t("9 Modul Preventif", "9 Preventive Modules")}</span>
          <span className="font-mono font-semibold text-violet-800">
            Freemium + B2B
          </span>
        </div>
      </div>
    );
  }

  // Default / smart-thermal-plate Fourier & Laplace PDE visual
  return (
    <div className="flex h-full w-full flex-col justify-between p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-xs font-semibold text-indigo-800 shadow-2xs">
          Fourier · Laplace 2D · ML
        </span>
        <span className="font-mono text-xs font-bold text-slate-900">
          {t("Mode Termal", "Thermal Modes")}
        </span>
      </div>
      <svg
        viewBox="0 0 240 88"
        className="my-2 h-22 w-full rounded-2xl bg-white/85 p-2"
        aria-hidden="true"
      >
        <path
          d="M 16 68 Q 70 6, 120 44 T 224 22"
          fill="none"
          stroke="#7C3AED"
          strokeWidth="2"
        />
        <path
          d="M 16 68 Q 120 8, 224 68"
          fill="none"
          stroke="#4338CA"
          strokeWidth="2.4"
        />
        <path
          d="M 16 68 Q 120 34, 224 68"
          fill="none"
          stroke="#0E7490"
          strokeDasharray="4 3"
          strokeWidth="1.8"
        />
      </svg>
      <div className="flex items-center justify-between text-xs text-slate-700">
        <span>Sturm–Liouville PDE</span>
        <span className="font-mono font-semibold text-indigo-800">
          {t("Prediktor Surrogate", "Surrogate Predictor")}
        </span>
      </div>
    </div>
  );
}
