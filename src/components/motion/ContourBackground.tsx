"use client";

import { useEffect, useRef } from "react";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/motion";

/**
 * Global Mathematical Contour / Isoline Background (GPU-composited replacement
 * for Lando Norris's WebGL topographic shader, tailored to our bright Daylight
 * Editorial Aurora Glass palette at subtle 5-8% cobalt/slate opacity).
 */
export function ContourBackground() {
  const primaryLayerRef = useRef<SVGSVGElement | null>(null);
  const secondaryLayerRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    ensureGsapRegistered();

    const primary = primaryLayerRef.current;
    const secondary = secondaryLayerRef.current;
    if (!primary || !secondary) return;

    const ctx = gsap.context(() => {
      gsap.to(primary, {
        yPercent: -8,
        xPercent: 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
        },
      });

      gsap.to(secondary, {
        yPercent: 7,
        xPercent: -1.8,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
    >
      {/* Layer A: Upper-Right & Mid-Page Cobalt Topographic Isolines (6.5% opacity) */}
      <svg
        ref={primaryLayerRef}
        viewBox="0 0 1440 1080"
        preserveAspectRatio="xMidYMid slice"
        className="absolute -inset-y-24 -inset-x-10 h-[122%] w-[108%] text-[#1d4ed8] opacity-[0.065] will-change-transform"
        fill="none"
      >
        {/* Topographic harmonic contours around focal attractor (right upper quadrant) */}
        <path
          d="M 860 -60 C 980 60, 1240 40, 1480 180"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M 760 -80 C 930 110, 1210 95, 1490 270"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <path
          d="M 650 -90 C 870 170, 1170 155, 1500 365"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M 520 -95 C 805 240, 1120 225, 1510 470"
          stroke="currentColor"
          strokeWidth="1.05"
        />
        <path
          d="M 380 -95 C 735 315, 1065 305, 1520 580"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M 220 -90 C 660 390, 1010 385, 1520 695"
          stroke="currentColor"
          strokeWidth="0.95"
        />

        {/* Closed Mathematical Level Set / Eigenmode Isoline Loop (Upper-Right) */}
        <path
          d="M 1030 190 C 1125 118, 1275 135, 1320 225 C 1365 315, 1265 415, 1150 402 C 1035 389, 935 262, 1030 190 Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <path
          d="M 1078 218 C 1142 172, 1236 184, 1268 242 C 1300 300, 1234 364, 1158 355 C 1082 346, 1014 264, 1078 218 Z"
          stroke="currentColor"
          strokeWidth="1.05"
        />
        <path
          d="M 1124 246 C 1162 220, 1208 228, 1226 262 C 1244 296, 1206 326, 1164 320 C 1122 314, 1086 272, 1124 246 Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        {/* Lower-Left Saddle Point Wave Contours */}
        <path
          d="M -80 560 C 170 490, 380 660, 620 615 C 860 570, 1080 420, 1520 510"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M -80 645 C 190 575, 405 745, 650 698 C 895 651, 1110 505, 1520 595"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M -80 735 C 215 665, 430 830, 680 782 C 930 734, 1140 595, 1520 685"
          stroke="currentColor"
          strokeWidth="0.95"
        />
      </svg>

      {/* Layer B: Slate Counter-Shifting Contour Isolines (6% opacity) */}
      <svg
        ref={secondaryLayerRef}
        viewBox="0 0 1440 1080"
        preserveAspectRatio="xMidYMid slice"
        className="absolute -inset-y-24 -inset-x-10 h-[122%] w-[108%] text-[#475569] opacity-[0.06] will-change-transform"
        fill="none"
      >
        {/* Left-Mid Isoline Basin */}
        <path
          d="M 85 385 C 185 305, 345 335, 385 430 C 425 525, 315 625, 195 605 C 75 585, -15 465, 85 385 Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <path
          d="M 135 418 C 202 365, 308 386, 334 448 C 360 510, 286 575, 206 562 C 126 549, 68 471, 135 418 Z"
          stroke="currentColor"
          strokeWidth="1.05"
        />
        <path
          d="M 182 448 C 218 422, 272 434, 286 468 C 300 502, 260 532, 218 525 C 176 518, 146 474, 182 448 Z"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeDasharray="5 5"
        />

        {/* Lower-Right Flowing Level Curves */}
        <path
          d="M -60 880 C 260 810, 560 950, 880 860 C 1140 786, 1310 830, 1500 770"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M -60 960 C 280 892, 585 1025, 910 936 C 1165 866, 1330 908, 1500 852"
          stroke="currentColor"
          strokeWidth="1.05"
        />
        <path
          d="M -60 1040 C 300 976, 610 1098, 940 1012 C 1190 946, 1350 985, 1500 934"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
