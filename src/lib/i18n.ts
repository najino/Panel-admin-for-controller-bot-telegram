import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { en } from '@/locales/en';
import { fa } from '@/locales/fa';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fa: { translation: fa },
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

// Handle RTL/LTR
i18n.on('languageChanged', (lng) => {
  document.dir = lng === 'fa' ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
  // Use a generic font family or toggle classes if needed for specific fonts
  if (lng === 'fa') {
    document.body.classList.add('font-persian');
  } else {
    document.body.classList.remove('font-persian');
  }
});

// Initialize direction
document.dir = i18n.language === 'fa' ? 'rtl' : 'ltr';

export default i18n;
