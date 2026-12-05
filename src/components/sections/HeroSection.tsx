"use client";

import { ArrowUpRight, Award, CheckCircle2, Mail } from "lucide-react";
import { useEffect, useRef } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { useLanguage } from "@/context/LanguageContext";
import {
  EASE_MOTION,
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/motion";
import type { PortfolioProfile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: PortfolioProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const { pick, t } = useLanguage();
  const { velocityRef } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const nameLineRef = useRef<HTMLSpanElement | null>(null);
  const roleLineRef = useRef<HTMLSpanElement | null>(null);
  const copyGroupRef = useRef<HTMLDivElement | null>(null);
  const portraitStageRef = useRef<HTMLDivElement | null>(null);
  const portraitFrameRef = useRef<HTMLDivElement | null>(null);
  const topMetricRef = useRef<HTMLDivElement | null>(null);
  const bottomMetricRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const marqueePausedRef = useRef(false);

  const rawCredentials = pick(profile.credentials_bar);
  const ecosystemBadges = rawCredentials
    ? rawCredentials
        .split("·")
        .map((s) => s.trim())
        .filter(Boolean)
    : [
        "Universitas Sebelas Maret",
        "Google Student Ambassador '25",
        "Novo Club Batch 4",
        "LPM Kentingan",
      ];

  const targetRoleChips = [
    t("Data & Business Analytics", "Data & Business Analytics"),
    t("Strategi Produk/Proyek", "Product & Project Strategy"),
    t("Management Trainee", "Management Trainee"),
  ];

  // Masked Editorial Line Reveal + Light ScrollTrigger Depth Parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASE_MOTION } });

      if (badgeRef.current) {
        tl.fromTo(
          badgeRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, clearProps: "transform,opacity" },
          0
        );
      }

      const headlineLines = [nameLineRef.current, roleLineRef.current].filter(
        (el): el is HTMLSpanElement => el !== null
      );

      if (headlineLines.length > 0) {
        tl.fromTo(
          headlineLines,
          {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            y: 28,
            opacity: 0.01,
          },
          {
            clipPath: "polygon(0% -10%, 100% -10%, 100% 118%, 0% 118%)",
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.11,
            clearProps: "clipPath,transform,opacity",
          },
          0.08
        );
      }

      if (copyGroupRef.current) {
        tl.fromTo(
          copyGroupRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.72, clearProps: "transform,opacity" },
          0.26
        );
      }

      if (portraitStageRef.current) {
        tl.fromTo(
          portraitStageRef.current,
          { opacity: 0, y: 20, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.82,
            clearProps: "transform,opacity",
          },
          0.16
        );
      }

      // Subtle multi-plane ScrollTrigger parallax between portrait frame and floating badges
      if (portraitFrameRef.current) {
        gsap.to(portraitFrameRef.current, {
          y: -14,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
      }

      if (topMetricRef.current) {
        gsap.to(topMetricRef.current, {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });
      }

      if (bottomMetricRef.current) {
        gsap.to(bottomMetricRef.current, {
          y: 20,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Continuous Credibility Marquee with Scroll Velocity Boost (Pause on Hover)
  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track || prefersReducedMotion()) return;

    ensureGsapRegistered();

    let offsetPercent = 0;
    let smoothedVelocity = 0;

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 50) / 1000;
      const rawVelocity = velocityRef.current;

      // Smooth velocity impulse so marquee glides organically with scroll direction
      smoothedVelocity += (rawVelocity - smoothedVelocity) * 0.08;

      if (!marqueePausedRef.current) {
        // Calm base drift (-2.4% / sec) + subtle velocity push clamped for readability
        const scrollBoost = Math.max(-18, Math.min(18, smoothedVelocity * 0.45));
        offsetPercent -= (2.4 + scrollBoost) * dt;

        // Seamless wrap across duplicated 50% track width
        if (offsetPercent <= -50) {
          offsetPercent += 50;
        } else if (offsetPercent > 0) {
          offsetPercent -= 50;
        }

        track.style.transform = `translate3d(${offsetPercent}%, 0, 0)`;
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      track.style.transform = "";
    };
  }, [velocityRef]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 pt-12 pb-16 sm:scroll-mt-32 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Column (7/12): Editorial Typography & 15-Second Positioning */}
        <div className="lg:col-span-7">
          {/* Availability Status + Target Internship Tracks */}
          <div
            ref={badgeRef}
            className="inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 shadow-2xs"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#047857]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#047857]"
              />
              <span>{t("Terbuka Magang:", "Open for Internship:")}</span>
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {targetRoleChips.map((role, index) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-800"
                >
                  <span>{role}</span>
                  {index < targetRoleChips.length - 1 && (
                    <span className="text-slate-400" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Primary Name (H1) & Capability Role — Masked Editorial Line Reveal */}
          <h1 className="font-display mt-6 text-4xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
            <span ref={nameLineRef} className="block">
              {pick(profile.full_name)}
            </span>
            <span
              ref={roleLineRef}
              className="font-display mt-2.5 block text-2xl font-medium tracking-[-0.02em] text-[#1D4ED8] sm:text-3xl lg:text-[2.125rem] lg:leading-tight"
            >
              {pick(profile.headline)}
            </span>
          </h1>

          {/* Core Brand Statement, Bio & 1 Primary + 1 Secondary CTA */}
          <div ref={copyGroupRef}>
            <p className="mt-5 max-w-[58ch] text-base font-medium leading-relaxed text-slate-800 sm:text-lg">
              {pick(profile.subheadline)}
            </p>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-slate-600 sm:text-base">
              {pick(profile.bio_short)}
            </p>

            {/* Primary & Secondary Actions + Quiet Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="btn-aurora lando-trigger inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="lando-roll">
                  <span className="lando-roll-text">
                    {t("Jelajahi Studi Kasus", "Explore My Work")}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  "Internship / Collaboration Inquiry — Mohamad Nur Rohman"
                )}`}
                className="lando-trigger inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-[background-color,border-color,color] duration-200 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <Mail className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span className="lando-roll">
                  <span className="lando-roll-text">
                    {t("Kirim Email", "Send Email")}
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-4 pl-1 sm:pl-2">
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lando-trigger inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <span className="lando-roll">
                    <span className="lando-roll-text">LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={profile.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lando-trigger inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <span className="lando-roll">
                    <span className="lando-roll-text">Instagram</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Ecosystem Credentials Marquee Strip (Scroll-Boosted, Pause on Hover, Reduced-Motion Static Fallback) */}
            <div
              className="mt-8 border-t border-slate-200/90 pt-4"
              onMouseEnter={() => {
                marqueePausedRef.current = true;
              }}
              onMouseLeave={() => {
                marqueePausedRef.current = false;
              }}
              onFocus={() => {
                marqueePausedRef.current = true;
              }}
              onBlur={() => {
                marqueePausedRef.current = false;
              }}
            >
              {/* Accessible screen-reader summary + reduced-motion static strip */}
              <div className="hidden flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm motion-reduce:flex">
                {ecosystemBadges.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < ecosystemBadges.length - 1 && (
                      <span className="text-slate-400" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              {/* Continuous Scroll-Boosted Marquee (Hidden when prefers-reduced-motion: reduce) */}
              <div
                className="marquee-mask relative overflow-hidden motion-reduce:hidden"
                aria-label={t("Ekosistem & Kredensial Utama", "Key Ecosystem & Credentials")}
              >
                <div
                  ref={marqueeTrackRef}
                  className="flex w-max items-center will-change-transform"
                >
                  {[0, 1].map((dupIndex) => (
                    <div
                      key={dupIndex}
                      aria-hidden={dupIndex === 1 ? true : undefined}
                      className="flex shrink-0 items-center gap-x-4 pr-4 text-xs font-medium whitespace-nowrap text-slate-600 sm:text-sm"
                    >
                      {ecosystemBadges.map((item) => (
                        <span
                          key={`${dupIndex}-${item}`}
                          className="inline-flex items-center gap-4"
                        >
                          <span className="transition-colors hover:text-[#1D4ED8]">
                            {item}
                          </span>
                          <span className="text-slate-400" aria-hidden="true">
                            ·
                          </span>
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5/12): Crisp Editorial Portrait Bento Frame + Parallax Impact Cards */}
        <div
          ref={portraitStageRef}
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[376px] lg:col-span-5"
        >
          <div className="relative mx-auto h-[380px] w-full sm:h-[448px]">
            {/* Upright Editorial Frame (Subtle Scroll Depth Plane) */}
            <div
              ref={portraitFrameRef}
              className="glass-card absolute inset-0 overflow-hidden rounded-2xl p-2.5 will-change-transform"
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl border border-slate-200/70 bg-[#eef2f6]">
                {/* Transparent WebP Portrait */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rohman-portrait.webp"
                  alt="Mohamad Nur Rohman — Mathematics Universitas Sebelas Maret, Google Student Ambassador, Head of Division Novo Club"
                  width={450}
                  height={600}
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  className="relative z-10 h-full w-full select-none object-contain object-bottom pt-3 drop-shadow-[0_12px_20px_rgba(15,23,42,0.14)]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12 bg-gradient-to-t from-slate-900/8 via-transparent to-transparent"
                />
              </div>
            </div>

            {/* Floating Card 1 (Top Right): Credential + Parallax Plane */}
            <div
              ref={topMetricRef}
              className="glass-card-elevated absolute -top-3 right-0 z-30 flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 will-change-transform sm:-right-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="font-mono text-xs font-medium text-slate-950">
                  {t("Google Ambassador '25", "Google Ambassador '25")}
                </p>
                <p className="text-xs text-slate-600">
                  {t("Ka. Divisi · Novo Club", "Head of Div · Novo Club")}
                </p>
              </div>
            </div>

            {/* Floating Card 2 (Bottom Right): Quantitative Impact + Counter-Parallax Plane */}
            <div
              ref={bottomMetricRef}
              className="glass-card-elevated absolute -bottom-4 right-0 left-0 z-30 mx-auto w-[92%] rounded-xl p-3.5 will-change-transform sm:-right-5 sm:left-auto sm:mx-0 sm:w-64"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-slate-600">
                    {t("Kepuasan Program", "Program Satisfaction")}
                  </p>
                  <p className="mt-0.5 font-mono text-xl font-semibold tracking-tight tabular-nums text-slate-950">
                    90%+
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#ecfdf5] px-2.5 py-1 font-mono text-xs font-medium text-[#047857]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">70+ {t("Peserta", "Attendees")}</span>
                </span>
              </div>
              <p className="mt-2 whitespace-nowrap border-t border-slate-200/80 pt-2 font-mono text-[11px] text-slate-600 tabular-nums">
                {t(
                  "20+ Tim Divisi · 100+ Data",
                  "20+ Staff · 100+ Audited"
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
