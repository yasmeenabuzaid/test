"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import en from './locales/en.json';
import ar from './locales/ar.json';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState('en');
  
  const translations = {
    en,
    ar
  };

  const t = (key) => {
    return translations[locale][key] || key;
  };

  const toggleLanguage = () => {
    setLocale((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  useEffect(() => {
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
