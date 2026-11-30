"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { BilingualText, Language } from "@/types/portfolio";

const STORAGE_KEY = "rohman-portfolio-lang";
const LANG_CHANGE_EVENT = "rohman-portfolio-lang-change";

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

function subscribeToLanguageStore(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (!event.key || event.key === STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(LANG_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(LANG_CHANGE_EVENT, onStoreChange);
  };
}

export function LanguageProvider({
  children,
  defaultLanguage = "en",
}: {
  children: ReactNode;
  defaultLanguage?: Language;
}) {
  const getClientSnapshot = useCallback((): Language => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") {
        return saved;
      }
    } catch {
      // Ignore private-browsing storage restrictions
    }
    return defaultLanguage;
  }, [defaultLanguage]);

  const getServerSnapshot = useCallback(
    (): Language => defaultLanguage,
    [defaultLanguage]
  );

  const lang = useSyncExternalStore(
    subscribeToLanguageStore,
    getClientSnapshot,
    getServerSnapshot
  );

  // Synchronize <html lang="..."> and document.title whenever `lang` changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "id"
        ? "Mohamad Nur Rohman — Pemimpin Analitis & Pencerita Data"
        : "Mohamad Nur Rohman — Analytical Leader & Data Storyteller";
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
      window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
    } catch {
      // Ignore private-browsing storage restrictions
    }
  }, []);

  const toggleLang = useCallback(() => {
    const next: Language = lang === "id" ? "en" : "id";
    setLang(next);
  }, [lang, setLang]);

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
