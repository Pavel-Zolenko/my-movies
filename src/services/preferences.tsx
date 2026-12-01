import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { loadLanguage } from './i18n';

export type AppLanguage = 'uk' | 'en';
export type AppTheme = 'dark' | 'light';

interface PreferencesContextValue {
  language: AppLanguage;
  apiLanguage: 'uk-UA' | 'en-US';
  theme: AppTheme;
  setLanguage: (language: AppLanguage) => void;
  toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);
const storageKey = 'cineverse-preferences';

const readPreferences = (): Pick<PreferencesContextValue, 'language' | 'theme'> => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}') as Partial<{
      language: AppLanguage;
      theme: AppTheme;
    }>;
    return {
      language: saved.language === 'en' ? 'en' : 'uk',
      theme: saved.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return { language: 'uk', theme: 'dark' };
  }
};

export function PreferencesProvider({ children }: PropsWithChildren) {
  const [settings, setSettings] = useState(readPreferences);

  useEffect(() => {
    void loadLanguage(settings.language);
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
    localStorage.setItem(storageKey, JSON.stringify(settings));
  }, [settings]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      ...settings,
      apiLanguage: settings.language === 'uk' ? 'uk-UA' : 'en-US',
      setLanguage: language => setSettings(previous => ({ ...previous, language })),
      toggleTheme: () =>
        setSettings(previous => ({
          ...previous,
          theme: previous.theme === 'dark' ? 'light' : 'dark',
        })),
    }),
    [settings]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider');
  return context;
}
