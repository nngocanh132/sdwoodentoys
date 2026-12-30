import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { translations, TranslationDict } from '../i18n/translations';

export type Language = 'vi' | 'en';

export const LANGUAGE_STORAGE_KEY = 'sd_wooden_toys_lang_v1';

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  toggleLang: () => void;
  isSwitching: boolean;
  t: TranslationDict;
}

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'vi';
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => loadInitialLanguage());
  const [isSwitching, setIsSwitching] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
  }, [lang]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const setLang = useCallback(
    (next: Language) => {
      if (next === lang) return;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      setIsSwitching(true);
      setLangState(next);
      timerRef.current = window.setTimeout(() => {
        setIsSwitching(false);
        timerRef.current = null;
      }, 220);
    },
    [lang]
  );

  const toggleLang = useCallback(() => {
    setLang(lang === 'vi' ? 'en' : 'vi');
  }, [lang, setLang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      isSwitching,
      t: translations[lang],
    }),
    [lang, setLang, toggleLang, isSwitching]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
