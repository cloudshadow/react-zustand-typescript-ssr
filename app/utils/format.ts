/** Locale-aware formatting helpers. Pure functions -- SSR-safe. */

/** ar-SA is displayed with the Gregorian calendar and Latin digits. */
function normaliseLocale(locale: string): string {
  return locale === 'ar-SA' ? 'ar-u-nu-latn-ca-gregory' : locale;
}

export function formatDate(date: string | Date, locale: string): string {
  return new Date(date).toLocaleDateString(normaliseLocale(locale), {
    month: 'long',
    day: '2-digit',
  });
}

export function formatDateWithYear(date: string | Date, locale: string): string {
  return new Date(date).toLocaleDateString(normaliseLocale(locale), {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  });
}

export function formatCurrency(amount: number, locale: string, currency: string): string {
  return new Intl.NumberFormat(normaliseLocale(locale), { style: 'currency', currency }).format(
    amount,
  );
}
