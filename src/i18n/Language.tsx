import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
export type Language = 'fr' | 'en' | 'ar';
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void } | null>(null);
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try { const value = localStorage.getItem('site_language'); return value === 'en' || value === 'ar' ? value : 'fr'; } catch { return 'fr'; }
  });
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('site_language', language); } catch { /* Storage is optional. */ }
  }, [language]);
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { const value = useContext(LanguageContext); if (!value) throw new Error('Missing LanguageProvider'); return value; }
