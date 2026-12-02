"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let pluginRegistered = false;

export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || pluginRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  pluginRegistered = true;
}

/**
 * Exact JS easing function matching CSS `--ease-motion: cubic-bezier(0.65, 0.05, 0, 1)`.
 * Solves B_x(t) = x via Newton-Raphson with bisection fallback, then returns B_y(t).
 */
function createCubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): (progress: number) => number {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;

  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleCurveX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleCurveY = (t: number) => ((ay * t + by) * t + cy) * t;
  const sampleCurveDerivativeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;

    let t = x;
    for (let i = 0; i < 6; i++) {
      const currentX = sampleCurveX(t) - x;
      if (Math.abs(currentX) < 1e-5) {
        return sampleCurveY(t);
      }
      const derivative = sampleCurveDerivativeX(t);
      if (Math.abs(derivative) < 1e-6) break;
      t -= currentX / derivative;
    }

    let t0 = 0;
    let t1 = 1;
    t = x;
    while (t0 < t1) {
      const currentX = sampleCurveX(t);
      if (Math.abs(currentX - x) < 1e-5) return sampleCurveY(t);
      if (x > currentX) t0 = t;
      else t1 = t;
      t = (t1 - t0) * 0.5 + t0;
      if (t1 - t0 < 1e-5) break;
    }

    return sampleCurveY(t);
  };
}

/** Shared Lando-inspired exponential-feeling ease: cubic-bezier(0.65, 0.05, 0, 1) */
export const EASE_MOTION = createCubicBezier(0.65, 0.05, 0, 1);

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let refreshRafId = 0;

/**
 * Safely refreshes GSAP ScrollTrigger positions after React layout commits
 * (e.g., ID | EN language switch, #work pillar filter change, or timeline expand).
 */
export function refreshScrollTrigger(): void {
  if (typeof window === "undefined") return;
  ensureGsapRegistered();
  if (refreshRafId) {
    window.cancelAnimationFrame(refreshRafId);
  }
  refreshRafId = window.requestAnimationFrame(() => {
    refreshRafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      refreshRafId = 0;
    });
  });
}

export { gsap, ScrollTrigger };
