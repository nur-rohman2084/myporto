"use client";

import { ArrowUpRight, ChevronRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { useLanguage } from "@/context/LanguageContext";
import type { PortfolioProfile } from "@/types/portfolio";

interface NavbarProps {
  profile: PortfolioProfile;
}

const SPY_SECTION_IDS = [
  "about",
  "pillars",
  "work",
  "leadership",
  "codelab",
  "contact",
] as const;

export function Navbar({ profile }: NavbarProps) {
  const { lang, pick, setLang, t } = useLanguage();
  const { stopScroll, startScroll } = useSmoothScroll();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const navListRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const navItems = [
    { id: "about", href: "#about", label: t("Tentang", "About") },
    { id: "pillars", href: "#pillars", label: t("4 Pilar", "Pillars") },
    { id: "work", href: "#work", label: t("Studi Kasus", "Case Studies") },
    { id: "leadership", href: "#leadership", label: t("Kepemimpinan", "Leadership") },
    { id: "codelab", href: "#codelab", label: t("Lab Kode", "Code Lab") },
  ];

  // Lock/unlock Lenis when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    stopScroll();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      startScroll();
    };
  }, [mobileMenuOpen, stopScroll, startScroll]);

  // Deterministic scroll-spy so rapid scrolls & anchor jumps always highlight the exact active section
  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const triggerLine = Math.min(240, window.innerHeight * 0.32);

      // Clear active pill when at the very top (Hero)
      const aboutEl = document.getElementById("about");
      if (scrollY < 80 || (aboutEl && aboutEl.getBoundingClientRect().top > triggerLine + 80)) {
        setActiveSection((prev) => (prev === "" ? prev : ""));
        return;
      }

      let current = "";
      for (const id of SPY_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= triggerLine) {
          current = id;
        }
      }

      // Hide center pill if user scrolled all the way into the Contact footer
      const nextActive = current === "contact" ? "" : current;
      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const syncPillPosition = useCallback(() => {
    const listEl = navListRef.current;
    const activeLink = activeSection ? linkRefs.current[activeSection] : null;
    if (!listEl || !activeLink) {
      setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const listRect = listEl.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const left = linkRect.left - listRect.left;
    const width = linkRect.width;

    setPillStyle((prev) =>
      prev.visible && Math.abs(prev.left - left) < 0.5 && Math.abs(prev.width - width) < 0.5
        ? prev
        : { left, width, visible: true }
    );
  }, [activeSection]);

  // Reposition sliding active pill whenever activeSection or language label widths change
  useLayoutEffect(() => {
    const raf = window.requestAnimationFrame(syncPillPosition);
    window.addEventListener("resize", syncPillPosition, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncPillPosition);
    };
  }, [syncPillPosition, lang]);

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
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200/80 bg-white shadow-2xs transition-transform duration-300 ease-[var(--ease-motion)] group-hover:scale-105">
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

        {/* Center: Smooth Anchor Links with Sliding Active Pill & Lando CSS Text-Shadow Roll */}
        <ul ref={navListRef} className="relative hidden items-center gap-1 lg:flex">
          {/* Sliding Active Indicator Pill */}
          <li aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0">
            <span
              className="nav-active-pill block h-full rounded-full border border-slate-200/80 bg-slate-900/[0.06]"
              style={{
                width: `${pillStyle.width}px`,
                transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                opacity: pillStyle.visible ? 1 : 0,
              }}
            />
          </li>

          {navItems.map((item) => {
            const isCurrent = activeSection === item.id;
            return (
              <li key={item.href} className="relative z-10">
                <a
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`lando-trigger inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isCurrent
                      ? "font-semibold text-slate-950"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  <span className="lando-roll">
                    <span className="lando-roll-text">{item.label}</span>
                  </span>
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
            className="lando-trigger hidden items-center gap-1.5 rounded-full border border-slate-300/90 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-2xs transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 sm:inline-flex sm:text-sm"
          >
            <span className="lando-roll">
              <span className="lando-roll-text">
                {t("Hubungi Saya", "Let's Talk")}
              </span>
            </span>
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
          data-lenis-prevent
          className="glass-card-elevated mt-2 rounded-3xl p-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      isCurrent
                        ? "bg-slate-900/[0.06] font-semibold text-slate-950"
                        : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-950"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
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
