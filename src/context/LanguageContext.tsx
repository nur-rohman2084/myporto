"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BilingualText, Language } from "@/types/portfolio";

const STORAGE_KEY = "rohman-portfolio-lang";

interface LanguageContextValue {
  lang: Language;
  setLang: (nextLang: Language) => void;
  toggleLang: () => void;
  t: (idText: string, enText: string) => string;
  pick: (bilingual: BilingualText) => string;
  pickList: (bilingualList: { id: string[]; en: string[] }) => string[];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({
  children,
  defaultLanguage = "en",
}: {
  children: ReactNode;
  defaultLanguage?: Language;
}) {
  const [lang, setLangState] = useState<Language>(defaultLanguage);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = defaultLanguage;
      }
    } catch {
      document.documentElement.lang = defaultLanguage;
    }
  }, [defaultLanguage]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore private-browsing storage restrictions
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = nextLang;
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Language = prev === "id" ? "en" : "id";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore private-browsing storage restrictions
      }
      if (typeof document !== "undefined") {
        document.documentElement.lang = next;
      }
      return next;
    });
  }, []);

  const t = useCallback(
    (idText: string, enText: string) => (lang === "id" ? idText : enText),
    [lang]
  );

  const pick = useCallback(
    (bilingual: BilingualText) =>
      lang === "id" ? bilingual.id : bilingual.en || bilingual.id,
    [lang]
  );

  const pickList = useCallback(
    (bilingualList: { id: string[]; en: string[] }) =>
      lang === "id"
        ? bilingualList.id
        : bilingualList.en.length > 0
        ? bilingualList.en
        : bilingualList.id,
    [lang]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t,
      pick,
      pickList,
    }),
    [lang, setLang, toggleLang, t, pick, pickList]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a <LanguageProvider />");
  }
  return context;
}
