"use client";

import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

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
  /** Delay in milliseconds before the transition starts when entering viewport */
  delay?: number;
  /** Duration in milliseconds */
  duration?: number;
  /** Repeats animation every time element enters/exits viewport on scroll up/down */
  repeat?: boolean;
  /** Intersection threshold (0 to 1) */
  threshold?: number;
  /** HTML tag to render (default: "div") */
  as?: ElementType;
}

export function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = 650,
  repeat = true,
  threshold = 0.14,
  as: Component = "div",
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // CSS @media (prefers-reduced-motion: reduce) already forces opacity: 1 and transform: none
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (!repeat) {
              observer.unobserve(entry.target);
            }
          } else if (repeat) {
            setIsVisible(false);
          }
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [repeat, threshold]);

  const style: CSSProperties = {
    "--sr-delay": `${isVisible ? delay : 0}ms`,
    "--sr-duration": `${duration}ms`,
  } as CSSProperties;

  return (
    <Component
      ref={ref}
      data-reveal={variant}
      data-visible={isVisible ? "true" : "false"}
      style={style}
      className={`scroll-reveal ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
