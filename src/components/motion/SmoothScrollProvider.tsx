"use client";

import Lenis from "lenis";
import {
  createContext,
  type MutableRefObject,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  refreshScrollTrigger,
  ScrollTrigger,
} from "@/lib/motion";

interface SmoothScrollContextValue {
  stopScroll: () => void;
  startScroll: () => void;
  scrollToTarget: (
    target: string | number | HTMLElement,
    options?: { offset?: number; immediate?: boolean }
  ) => void;
  velocityRef: MutableRefObject<number>;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);
  const velocityRef = useRef(0);
  const isInitialLangMount = useRef(true);

  useEffect(() => {
    ensureGsapRegistered();

    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    const handleLenisScroll = (instance: Lenis) => {
      velocityRef.current = instance.velocity;
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh once web fonts finish loading so trigger positions match final line heights
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        refreshScrollTrigger();
      });
    }

    // Intercept hash anchor clicks within the public portfolio so Lenis glides cleanly with navbar clearance
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const targetEl = event.target as HTMLElement | null;
      const anchor = targetEl?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const destination = document.querySelector<HTMLElement>(href);
      if (!destination) return;

      event.preventDefault();
      if (href === "#top") {
        lenis.scrollTo(0, { duration: 1.05 });
      } else {
        // Lenis natively honors each section's CSS `scroll-margin-top` (`scroll-mt-28 sm:scroll-mt-32`)
        lenis.scrollTo(destination, {
          offset: 0,
          duration: 1.05,
        });
      }

      // Keep URL hash synced cleanly without triggering native jump
      if (window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
    };

    document.addEventListener("click", handleAnchorClick);

    const handleResize = () => {
      refreshScrollTrigger();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("resize", handleResize);
      gsap.ticker.remove(tick);
      lenis.off("scroll", handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
      velocityRef.current = 0;
    };
  }, []);

  // Re-calculate all ScrollTrigger positions whenever ID | EN language changes
  useEffect(() => {
    if (isInitialLangMount.current) {
      isInitialLangMount.current = false;
      return;
    }
    refreshScrollTrigger();
  }, [lang]);

  const stopScroll = useCallback(() => {
    lockCountRef.current += 1;
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      lenisRef.current?.start();
    }
  }, []);

  const scrollToTarget = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; immediate?: boolean }
    ) => {
      const lenis = lenisRef.current;
      const offset = options?.offset ?? 0;

      if (lenis) {
        if (target === "#top") {
          lenis.scrollTo(0, {
            immediate: options?.immediate ?? false,
            duration: options?.immediate ? 0 : 1.05,
          });
        } else {
          lenis.scrollTo(target, {
            offset,
            immediate: options?.immediate ?? false,
            duration: options?.immediate ? 0 : 1.05,
          });
        }
        return;
      }

      // Reduced-motion / fallback native scroll
      if (typeof target === "number" || target === "#top") {
        window.scrollTo({ top: typeof target === "number" ? target : 0 });
        return;
      }
      const el =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;
      el?.scrollIntoView({ behavior: "auto", block: "start" });
    },
    []
  );

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      stopScroll,
      startScroll,
      scrollToTarget,
      velocityRef,
    }),
    [stopScroll, startScroll, scrollToTarget]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

const FALLBACK_VELOCITY_REF: MutableRefObject<number> = { current: 0 };

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    return {
      stopScroll: () => {},
      startScroll: () => {},
      scrollToTarget: (target) => {
        if (typeof window === "undefined") return;
        if (typeof target === "number" || target === "#top") {
          window.scrollTo({ top: typeof target === "number" ? target : 0 });
          return;
        }
        const el =
          typeof target === "string"
            ? document.querySelector<HTMLElement>(target)
            : target;
        el?.scrollIntoView({ behavior: "auto", block: "start" });
      },
      velocityRef: FALLBACK_VELOCITY_REF,
    };
  }
  return ctx;
}
