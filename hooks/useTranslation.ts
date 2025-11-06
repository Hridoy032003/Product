"use client";

import { useEffect, useState } from 'react';
import { useTranslation as useI18nextTranslation } from 'react-i18next';
import '@/lib/i18n';

export const useTranslation = (namespace: string = 'common') => {
  const { t, i18n } = useI18nextTranslation(namespace);
  const [language, setLanguageState] = useState<'en' | 'es'>('en');

  useEffect(() => {
    // Load language from localStorage on mount
    const savedLanguage = localStorage.getItem('language') as 'en' | 'es';
    if (savedLanguage) {
      setLanguageState(savedLanguage);
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  const changeLanguage = (lang: 'en' | 'es') => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    i18n.changeLanguage(lang);
  };

  return {
    t,
    language,
    changeLanguage,
    i18n,
  };
};
