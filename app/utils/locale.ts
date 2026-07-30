/**
 * Locale resolution.
 *
 * Language is resolved from the Accept-Language request header, which is the
 * standard HTTP mechanism. Crawlers and browsers both send it, so the first
 * paint is always in the right language without any client-side cookie read.
 */
import type { Locale } from '@/types';

const RTL_LANGUAGES = ['ar', 'ar-SA', 'he', 'he-IL', 'fa', 'ur'];

export const DEFAULT_LOCALE: Locale = {
  languageCode: 'en-US',
  dir: 'ltr',
};

/** Parses a raw `Cookie` header into a plain object. Server-side safe. */
export function parseCookieHeader(header: string | null): Record<string, string> {
  if (!header) return {};
  return header.split(';').reduce<Record<string, string>>((acc, part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return acc;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (key) acc[key] = decodeURIComponent(value);
    return acc;
  }, {});
}

export function dirFor(languageCode: string): 'ltr' | 'rtl' {
  const base = languageCode.split('-')[0] ?? languageCode;
  return RTL_LANGUAGES.includes(languageCode) || RTL_LANGUAGES.includes(base) ? 'rtl' : 'ltr';
}

/**
 * Resolves locale from the Accept-Language header.
 * Falls back to DEFAULT_LOCALE when the header is absent.
 */
export function resolveLocale(acceptLanguage: string | null): Locale {
  const languageCode =
    (acceptLanguage?.split(',')[0]?.split(';')[0]?.trim() || null) ?? DEFAULT_LOCALE.languageCode;
  return {
    languageCode: languageCode || DEFAULT_LOCALE.languageCode,
    dir: dirFor(languageCode),
  };
}

/** Mobile detection from the User-Agent header (decided on the server). */
export function isMobileUserAgent(userAgent: string): boolean {
  return /Mobi|Android|iPhone|iPod|IEMobile|Opera Mini|Windows Phone/i.test(userAgent);
}
