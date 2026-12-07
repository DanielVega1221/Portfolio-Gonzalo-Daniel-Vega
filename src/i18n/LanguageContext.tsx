import { useCallback, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { LangContext, type Lang } from './useLanguage';
import { safeSet } from '../lib/safeStorage';

/**
 * El idioma se deriva siempre de la URL, nunca de `navigator.language`.
 *
 * Antes, entrar a `/` con el navegador en inglés redirigía por JS a `/en`. Eso
 * confundía a Google: el render de la home en español terminaba en `/en`, así
 * que Search Console marcaba `/en` como duplicada y elegía `/` como canónica.
 * El cambio de idioma ahora es un enlace real (ver Layout) y la preferencia se
 * guarda recién cuando el usuario hace clic.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const lang: Lang = location.pathname.startsWith('/en') ? 'en' : 'es';

  const setLang = useCallback((next: Lang) => {
    safeSet('lang', next);
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
