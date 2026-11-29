"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { PortfolioProfile } from "@/types/portfolio";

interface NavbarProps {
  profile: PortfolioProfile;
}

export function Navbar({ profile }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "#about", label: t("Tentang", "About") },
    { href: "#pillars", label: t("4 Pilar", "Pillars") },
    { href: "#work", label: t("Studi Kasus", "Case Studies") },
    { href: "#leadership", label: t("Kepemimpinan", "Leadership") },
    { href: "#codelab", label: t("Lab Kode", "Code Lab") },
  ];

  return (
    <header className="sticky top-4 z-50 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:hidden">
      <nav
        aria-label={t("Navigasi Utama", "Primary Navigation")}
        className="flex items-center justify-between rounded-full border border-white/90 bg-white/80 px-3 py-2 shadow-[var(--shadow-glass)] backdrop-blur-xl sm:px-4 sm:py-2.5"
      >
        {/* Left: Brand Monogram + Identity */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B0F19] font-mono text-xs font-semibold tracking-wider text-white transition-transform duration-200 group-hover:scale-105">
            MR
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-900">
              {profile.full_name.en}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {t("Matematika · Data · Kepemimpinan", "Math · Data · Leadership")}
            </span>
          </div>
        </a>

        {/* Center: Smooth Anchor Links (Desktop) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-900/5 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Instant ID | EN Switcher + Primary Contact CTA (No Public CV Download) */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t("Pemilih Bahasa", "Language Switcher")}
            className="inline-flex items-center rounded-full border border-slate-200/90 bg-slate-100/80 p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={`cursor-pointer rounded-full px-2.5 py-1.5 font-mono text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                lang === "id"
                  ? "bg-[#0B0F19] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`cursor-pointer rounded-full px-2.5 py-1.5 font-mono text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                lang === "en"
                  ? "bg-[#0B0F19] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#0B0F19] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:inline-flex sm:text-sm"
          >
            <span>{t("Hubungi Saya", "Let's Talk")}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              mobileMenuOpen
                ? t("Tutup menu navigasi", "Close navigation menu")
                : t("Buka menu navigasi", "Open navigation menu")
            }
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="glass-card-elevated mt-2 rounded-3xl p-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-indigo-50/70 hover:text-slate-900"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-slate-200/70 pt-3 sm:hidden">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0B0F19] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
            >
              <span>{t("Hubungi Saya", "Let's Talk")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
