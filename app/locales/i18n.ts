'use client';

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import resourcesToBackend from 'i18next-resources-to-backend';

export const defaultLanguage = 'vi';
export const languages = ['vi', 'en'] as const;
export type Language = (typeof languages)[number];

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(resourcesToBackend((language: string, namespace: string) =>
      import(`./langs/${language}/${namespace}.json`)
    ))
    .use(initReactI18next)
    .init({
      fallbackLng: defaultLanguage,
      supportedLngs: languages,
      defaultNS: 'common',
      ns: ['common'],
      detection: {
        order: ['localStorage', 'navigator'],
        lookupLocalStorage: 'chogiavn_lang',
        caches: ['localStorage'],
      },
      interpolation: {
        escapeValue: false,
      },
    });
}

export default i18n;
