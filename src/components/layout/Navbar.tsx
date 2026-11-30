"use client";

import { ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { PortfolioProfile } from "@/types/portfolio";

interface NavbarProps {
  profile: PortfolioProfile;
}

export function Navbar({ profile }: NavbarProps) {
  const { lang, pick, setLang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const navItems = [
    { id: "about", href: "#about", label: t("Tentang", "About") },
    { id: "pillars", href: "#pillars", label: t("4 Pilar", "Pillars") },
    { id: "work", href: "#work", label: t("Studi Kasus", "Case Studies") },
    { id: "leadership", href: "#leadership", label: t("Kepemimpinan", "Leadership") },
    { id: "codelab", href: "#codelab", label: t("Lab Kode", "Code Lab") },
  ];

  useEffect(() => {
    const sectionIds = ["about", "pillars", "work", "leadership", "codelab", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 print:hidden">
      <nav
        aria-label={t("Navigasi Utama", "Primary Navigation")}
        className="flex items-center justify-between rounded-full border border-white/95 bg-white/88 px-3 py-2 shadow-[var(--shadow-glass)] backdrop-blur-xl sm:px-4 sm:py-2.5"
      >
        {/* Left: Brand Monogram + Identity */}
        <a
          href="#top"
          onClick={() => setActiveSection("")}
          className="group flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200/80 bg-white shadow-2xs transition-transform duration-200 group-hover:scale-105">
            <img
              src="/images/logo-mr.jpg"
              alt={pick(profile.full_name)}
              className="h-full w-full object-cover"
            />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-sm font-semibold tracking-[-0.015em] text-slate-950">
              {pick(profile.full_name)}
            </span>
            <span className="hidden text-xs font-medium text-slate-600 sm:block">
              {t("Matematika · Data · Kepemimpinan", "Math · Data · Leadership")}
            </span>
          </div>
        </a>

        {/* Center: Smooth Anchor Links with Active Scroll-Spy (Desktop) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isCurrent = activeSection === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isCurrent
                      ? "bg-slate-900/6 font-semibold text-slate-950"
                      : "text-slate-600 hover:bg-slate-900/4 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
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
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "text-slate-600 hover:text-slate-950"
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
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full border border-slate-300/90 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-2xs transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 sm:inline-flex sm:text-sm"
          >
            <span>{t("Hubungi Saya", "Let's Talk")}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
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
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100/80 hover:text-slate-950"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-slate-200/70 pt-3 sm:hidden">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-aurora flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-white"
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
