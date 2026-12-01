import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ukrainian from './locales/uk';

const resources = {
  uk: {
    translation: ukrainian,
  },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: 'uk',
  fallbackLng: 'uk',
  interpolation: { escapeValue: false },
});

let requestedLanguage: 'uk' | 'en' = 'uk';

export async function loadLanguage(language: 'uk' | 'en') {
  requestedLanguage = language;

  if (language === 'en' && !i18n.hasResourceBundle('en', 'translation')) {
    const { default: english } = await import('./locales/en');
    if (requestedLanguage !== 'en') return;
    i18n.addResourceBundle('en', 'translation', english, true, true);
  }

  await i18n.changeLanguage(language);
}

export default i18n;
