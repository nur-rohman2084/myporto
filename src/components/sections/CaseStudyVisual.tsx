"use client";

interface CaseStudyVisualProps {
  slug: string;
}

/**
 * Renders crisp, authentic analytical micro-visualizations inside each Case Study
 * `.glass-inner-stage` preview box so recruiters immediately see real quantitative output.
 */
export function CaseStudyVisual({ slug }: CaseStudyVisualProps) {
  if (slug === "visbi-marketing-bi") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 shadow-2xs">
            Power BI · Star-Schema
          </span>
          <span className="font-mono text-[11px] font-bold text-emerald-600">
            SEO 4.46x ROAS
          </span>
        </div>
        <div className="mt-3 space-y-2 rounded-2xl border border-white/90 bg-white/80 p-3">
          {[
            { label: "SEO Search", val: "4.46x", width: "92%", color: "bg-indigo-500" },
            { label: "IG Organic", val: "3.16x", width: "68%", color: "bg-violet-500" },
            { label: "Email CRM", val: "1.85x", width: "44%", color: "bg-sky-500" },
            { label: "Paid Ads", val: "0.01x", width: "8%", color: "bg-rose-400" },
          ].map((bar) => (
            <div key={bar.label} className="flex items-center gap-2 text-[10px]">
              <span className="w-18 shrink-0 font-medium text-slate-600">
                {bar.label}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${bar.color}`}
                  style={{ width: bar.width }}
                />
              </div>
              <span className="w-9 text-right font-mono font-semibold text-slate-800">
                {bar.val}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
          <span>26,000 Web Logs</span>
          <span className="font-mono font-semibold text-amber-600">
            75.02% View→Cart Drop
          </span>
        </div>
      </div>
    );
  }

  if (slug === "ipm-clustering-streamlit") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 shadow-2xs">
            K-Means · 38 Provinces
          </span>
          <span className="font-mono text-[11px] font-bold text-slate-800">
            3 Welfare Zones
          </span>
        </div>
        <svg
          viewBox="0 0 240 88"
          className="my-2 h-22 w-full rounded-2xl border border-white/90 bg-white/80 p-2"
          aria-hidden="true"
        >
          {/* Grid lines */}
          <line x1="20" y1="72" x2="225" y2="72" stroke="#E2E8F0" strokeWidth="1" />
          <line x1="20" y1="12" x2="20" y2="72" stroke="#E2E8F0" strokeWidth="1" />
          {/* Cluster 3: Underserved */}
          <circle cx="46" cy="60" r="5" fill="#F97316" fillOpacity="0.8" />
          <circle cx="58" cy="56" r="4.5" fill="#F97316" fillOpacity="0.8" />
          <circle cx="52" cy="65" r="4" fill="#F97316" fillOpacity="0.8" />
          {/* Cluster 2: Developing / Middle Income */}
          <circle cx="112" cy="42" r="5" fill="#6366F1" fillOpacity="0.8" />
          <circle cx="126" cy="38" r="5.5" fill="#6366F1" fillOpacity="0.8" />
          <circle cx="138" cy="45" r="4.5" fill="#6366F1" fillOpacity="0.8" />
          <circle cx="120" cy="49" r="4" fill="#6366F1" fillOpacity="0.8" />
          {/* Cluster 1: Global Advanced */}
          <circle cx="192" cy="22" r="5.5" fill="#10B981" fillOpacity="0.9" />
          <circle cx="206" cy="18" r="6" fill="#10B981" fillOpacity="0.9" />
          <circle cx="182" cy="27" r="4.5" fill="#10B981" fillOpacity="0.9" />
          {/* Positive correlation trend */}
          <path
            d="M 38 64 Q 120 44 212 16"
            fill="none"
            stroke="#94A3B8"
            strokeDasharray="3 3"
            strokeWidth="1.5"
          />
        </svg>
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span>BPS 2025 (RLS · HLS · UHH)</span>
          <span className="font-mono font-semibold text-indigo-600">
            Streamlit + Plotly
          </span>
        </div>
      </div>
    );
  }

  if (slug === "sensor-nonlinear-real-analysis") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 shadow-2xs">
            Real Analysis · 9 ML Models
          </span>
          <span className="font-mono text-[11px] font-bold text-emerald-600">
            -84.2% Failure
          </span>
        </div>
        <svg
          viewBox="0 0 240 88"
          className="my-2 h-22 w-full rounded-2xl border border-white/90 bg-white/80 p-2"
          aria-hidden="true"
        >
          {/* Alarm threshold horizontal dashed */}
          <line
            x1="18"
            y1="38"
            x2="224"
            y2="38"
            stroke="#F59E0B"
            strokeDasharray="3 3"
            strokeWidth="1.2"
          />
          {/* Uncertified oscillating curve */}
          <path
            d="M 20 74 C 52 50, 74 36, 98 28 C 122 20, 136 10, 154 24 C 172 38, 192 16, 220 34"
            fill="none"
            stroke="#FDA4AF"
            strokeWidth="1.8"
          />
          {/* Certified unimodal analytical sensor response F(x) */}
          <path
            d="M 20 74 C 65 36, 118 16, 152 16 C 182 16, 204 24, 220 32"
            fill="none"
            stroke="#4F46E5"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="152" cy="16" r="4" fill="#4F46E5" />
          <circle cx="83" cy="38" r="3.5" fill="#F59E0B" />
        </svg>
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span>600 Monte Carlo Runs</span>
          <span className="font-mono font-semibold text-slate-700">
            Lipschitz &amp; MVT Bounds
          </span>
        </div>
      </div>
    );
  }

  if (slug === "karhutla-rda-modeling") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 shadow-2xs">
            2D RDA PDE · 0.03° Grid
          </span>
          <span className="font-mono text-[11px] font-bold text-slate-800">
            720h ERA5
          </span>
        </div>
        <svg
          viewBox="0 0 240 88"
          className="my-2 h-22 w-full rounded-2xl border border-white/90 bg-white/80 p-2"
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
            stroke="#EA580C"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          {/* Advection wind vectors u100/v100 */}
          <path d="M 38 60 L 62 50" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 58 49 L 62 50 L 60 54" fill="none" stroke="#6366F1" strokeWidth="1.6" />
          <path d="M 46 34 L 70 24" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 66 23 L 70 24 L 68 28" fill="none" stroke="#6366F1" strokeWidth="1.6" />
          <path d="M 172 58 L 196 48" stroke="#6366F1" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span>ERA5 Wind + Soil Moisture</span>
          <span className="font-mono font-semibold text-amber-700">
            VIIRS NOAA-20
          </span>
        </div>
      </div>
    );
  }

  if (slug === "saku-sehat-gojek-case") {
    return (
      <div className="flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-violet-700 shadow-2xs">
            PRD · Youth Fintech
          </span>
          <span className="font-mono text-[11px] font-bold text-emerald-600">
            CekDulu AI
          </span>
        </div>
        <div className="my-2 rounded-2xl border border-white/90 bg-white/85 p-3">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold text-slate-700">
              Pre-Purchase Cashflow Check
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono font-bold text-emerald-700">
              SAFE · 82/100
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500" />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-500">
            <span>Survival Runway: +19 Days</span>
            <span className="font-mono text-slate-700">0% Pinjol Affiliate</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-slate-500">
          <span>9 Preventive Modules</span>
          <span className="font-mono font-semibold text-violet-600">
            Freemium + B2B
          </span>
        </div>
      </div>
    );
  }

  // Default / smart-thermal-plate Fourier & Laplace PDE visual
  return (
    <div className="flex h-full w-full flex-col justify-between p-4">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 shadow-2xs">
          Fourier · Laplace 2D · ML
        </span>
        <span className="font-mono text-[11px] font-bold text-slate-800">
          Thermal Eigenmodes
        </span>
      </div>
      <svg
        viewBox="0 0 240 88"
        className="my-2 h-22 w-full rounded-2xl border border-white/90 bg-white/80 p-2"
        aria-hidden="true"
      >
        <path
          d="M 16 68 Q 70 6, 120 44 T 224 22"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="2"
        />
        <path
          d="M 16 68 Q 120 8, 224 68"
          fill="none"
          stroke="#4F46E5"
          strokeWidth="2.4"
        />
        <path
          d="M 16 68 Q 120 34, 224 68"
          fill="none"
          stroke="#06B6D4"
          strokeDasharray="4 3"
          strokeWidth="1.8"
        />
      </svg>
      <div className="flex items-center justify-between text-[10px] text-slate-500">
        <span>Sturm–Liouville Modes</span>
        <span className="font-mono font-semibold text-indigo-600">
          Surrogate Predictor
        </span>
      </div>
    </div>
  );
}
