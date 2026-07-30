/** Country / language context, resolved from the Accept-Language header. */
export interface Locale {
  languageCode: string;
  /** 'rtl' for Arabic/Hebrew/Farsi/Urdu, otherwise 'ltr'. Set on <html dir>. */
  dir: 'ltr' | 'rtl';
}

/** Request context resolved once per request on the server and shared via the root loader. */
export interface RequestContext {
  locale: Locale;
  /**
   * Resolved from the User-Agent header on the SERVER.
   * The client MUST consume this value instead of re-detecting, otherwise the
   * desktop/mobile component split causes a hydration mismatch.
   */
  isMobile: boolean;
  /** Deployment environment derived from the request host. */
  env: 'test' | 'preprod' | 'production';
}
