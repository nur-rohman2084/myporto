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
  ScrollTrigger,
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

function getFromVars(variant: RevealVariant, fromTop = false): gsap.TweenVars {
  switch (variant) {
    case "fade-down":
      return { opacity: 0, y: fromTop ? 20 : -22 };
    case "fade-left":
      return { opacity: 0, x: -24 };
    case "fade-right":
      return { opacity: 0, x: 24 };
    case "zoom-in":
      return { opacity: 0, y: fromTop ? -14 : 16, scale: 0.96 };
    case "fade-up":
    default:
      return { opacity: 0, y: fromTop ? -18 : 26 };
  }
}

/**
 * Repeatable GSAP ScrollTrigger reveal container with `gsap.context()` cleanup.
 * Replays smoothly when scrolling both down (`onEnter`) and up (`onEnterBack`),
 * resets only after leaving the viewport completely, and guarantees visible
 * elements never get stuck at `opacity: 0` on fast scroll, anchor jumps, or tab filters.
 */
export function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = 680,
  as: Component = "div",
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const playReveal = (fromTop: boolean, useDelay: boolean) => {
        gsap.fromTo(
          node,
          { ...getFromVars(variant, fromTop), willChange: "transform, opacity" },
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: duration / 1000,
            delay: useDelay ? delay / 1000 : 0,
            ease: EASE_MOTION,
            overwrite: "auto",
            clearProps: "transform,willChange",
          }
        );
      };

      const resetHidden = (forTopReentry: boolean) => {
        gsap.killTweensOf(node);
        gsap.set(node, getFromVars(variant, forTopReentry));
      };

      const rect = node.getBoundingClientRect();
      const inViewportNow =
        rect.top < window.innerHeight * 0.96 && rect.bottom > window.innerHeight * 0.04;

      if (inViewportNow) {
        playReveal(false, true);
      } else if (rect.bottom <= window.innerHeight * 0.04) {
        // Mounted above current scroll position -> prime for smooth re-entry on scroll up
        resetHidden(true);
      } else {
        // Mounted below current scroll position -> prime for smooth entry on scroll down
        resetHidden(false);
      }

      ScrollTrigger.create({
        trigger: node,
        start: "top 94%",
        end: "bottom 6%",
        invalidateOnRefresh: true,
        onEnter: () => playReveal(false, true),
        onEnterBack: () => playReveal(true, false),
        onLeave: () => resetHidden(true),
        onLeaveBack: () => resetHidden(false),
        onRefresh: (self) => {
          if (self.isActive) {
            gsap.killTweensOf(node);
            gsap.set(node, {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              clearProps: "transform,willChange",
            });
          }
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
