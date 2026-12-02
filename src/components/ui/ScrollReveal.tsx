"use client";

import {
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import {
  EASE_MOTION,
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from "@/lib/motion";

export type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "zoom-in";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  /** Delay in milliseconds before the transition starts */
  delay?: number;
  /** Duration in milliseconds */
  duration?: number;
  /** HTML tag to render (default: "div") */
  as?: ElementType;
}

function getFromVars(variant: RevealVariant): gsap.TweenVars {
  switch (variant) {
    case "fade-down":
      return { opacity: 0, y: -22 };
    case "fade-left":
      return { opacity: 0, x: -24 };
    case "fade-right":
      return { opacity: 0, x: 24 };
    case "zoom-in":
      return { opacity: 0, y: 16, scale: 0.96 };
    case "fade-up":
    default:
      return { opacity: 0, y: 26 };
  }
}

/**
 * GSAP ScrollTrigger once-only (`once: true`) reveal container with `gsap.context()`
 * cleanup. Elements never revert to `opacity: 0` on fast scroll or anchor jumps,
 * and respect `prefers-reduced-motion: reduce`.
 */
export function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = 720,
  as: Component = "div",
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const rect = node.getBoundingClientRect();

      // If already scrolled past above the viewport (e.g., direct hash jump), keep visible immediately
      if (rect.bottom < 0) {
        gsap.set(node, { clearProps: "transform,opacity,willChange" });
        return;
      }

      const fromVars: gsap.TweenVars = {
        ...getFromVars(variant),
        willChange: "transform, opacity",
      };

      const toVars: gsap.TweenVars = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: duration / 1000,
        delay: delay / 1000,
        ease: EASE_MOTION,
        clearProps: "transform,opacity,willChange",
      };

      // If already visible inside the viewport on mount (initial hero, tab filter, or expanded cards), animate immediately
      if (rect.top < window.innerHeight * 0.94) {
        gsap.fromTo(node, fromVars, toVars);
        return;
      }

      gsap.fromTo(node, fromVars, {
        ...toVars,
        scrollTrigger: {
          trigger: node,
          start: "top 92%",
          once: true,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
      });
    }, node);

    return () => ctx.revert();
  }, [variant, delay, duration]);

  return (
    <Component ref={ref} className={className || undefined}>
      {children}
    </Component>
  );
}
