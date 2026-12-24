'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, Language } from '@/lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.en;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
const known = (value: string | null): value is Language => value === 'ar' || value === 'en';

// asked = language in the address (?lang=ar). Without it: the last choice on this device, then the browser's language.
export function LanguageProvider({ children, asked }: { children: React.ReactNode; asked?: Language }) {
  const [language, setLanguageState] = useState<Language>(asked || 'en');

  useEffect(() => {
    if (asked) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem('language'); } catch {}
    setLanguageState(known(saved) ? saved : navigator.language.startsWith('ar') ? 'ar' : 'en');
  }, [asked]);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try { localStorage.setItem('language', lang); } catch {}
    window.history.replaceState(null, '', `?lang=${lang}${window.location.hash}`);
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    dir: language === 'ar' ? 'rtl' : 'ltr',
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
