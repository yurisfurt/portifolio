import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language } from '../types';
import { Translations, translationsPt, translationsEn, translationsDe } from '../i18n/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'portfolio-lang';

const getHtmlLang = (lang: Language) => {
  if (lang === 'pt') return 'pt-BR';
  if (lang === 'de') return 'de';
  return 'en';
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'pt' || saved === 'en' || saved === 'de') {
        return saved;
      }
    }
    return 'pt';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = getHtmlLang(lang);
    }
  };

  const toggleLanguage = () => {
    const next: Language = language === 'pt' ? 'en' : language === 'en' ? 'de' : 'pt';
    setLanguage(next);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.lang = getHtmlLang(language);
    }
  }, [language]);

  const t = language === 'pt' ? translationsPt : language === 'de' ? translationsDe : translationsEn;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
