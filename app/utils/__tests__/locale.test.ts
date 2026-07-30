import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  dirFor,
  isMobileUserAgent,
  parseCookieHeader,
  resolveLocale,
} from '../locale';

describe('parseCookieHeader', () => {
  it('returns an empty object for a missing header', () => {
    expect(parseCookieHeader(null)).toEqual({});
  });

  it('parses multiple cookies and decodes values', () => {
    expect(parseCookieHeader('a=1; b=hello%20world')).toEqual({ a: '1', b: 'hello world' });
  });

  it('keeps "=" inside values intact', () => {
    expect(parseCookieHeader('t=a=b=c')).toEqual({ t: 'a=b=c' });
  });
});

describe('resolveLocale', () => {
  it('falls back to the default locale when no header is present', () => {
    expect(resolveLocale(null)).toEqual(DEFAULT_LOCALE);
  });

  it('picks the highest-priority language from Accept-Language', () => {
    expect(resolveLocale('zh-CN,zh;q=0.9,en;q=0.8').languageCode).toBe('zh-CN');
  });

  it('handles a simple language tag without quality weights', () => {
    expect(resolveLocale('fr-FR').languageCode).toBe('fr-FR');
  });

  it('marks RTL languages', () => {
    expect(resolveLocale('ar-SA').dir).toBe('rtl');
    expect(resolveLocale('he-IL').dir).toBe('rtl');
  });

  it('marks LTR languages', () => {
    expect(resolveLocale('en-US').dir).toBe('ltr');
    expect(resolveLocale('zh-CN').dir).toBe('ltr');
  });
});

describe('dirFor', () => {
  it.each([
    ['ar-SA', 'rtl'],
    ['he-IL', 'rtl'],
    ['ar', 'rtl'],
    ['en-US', 'ltr'],
    ['zh-CN', 'ltr'],
  ])('%s -> %s', (lang, expected) => {
    expect(dirFor(lang)).toBe(expected);
  });
});

describe('isMobileUserAgent', () => {
  it('detects iPhone', () => {
    expect(isMobileUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)')).toBe(true);
  });

  it('treats desktop Chrome as not mobile', () => {
    expect(isMobileUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/120')).toBe(
      false,
    );
  });

  it('handles an empty UA', () => {
    expect(isMobileUserAgent('')).toBe(false);
  });
});
