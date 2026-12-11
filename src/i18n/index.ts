import type { Dictionary } from './types';
import { en } from './en';
import { es } from './es';

export type Locale = 'en' | 'es';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: Locale[] = ['en', 'es'];

export const dictionaries: Record<Locale, Dictionary> = { en, es };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Ruta raiz de cada idioma. El ingles vive en la raiz del dominio. */
export function localeHome(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}/`;
}

/** Construye una ruta interna dentro de un idioma. */
export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const base = localeHome(locale);
  return clean ? `${base}${clean}/` : base;
}

/** Etiqueta corta del selector de idioma. */
export const localeLabel: Record<Locale, string> = { en: 'EN', es: 'ES' };

/** Nombre completo, para atributos de accesibilidad. */
export const localeName: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
};

export type { Dictionary };
