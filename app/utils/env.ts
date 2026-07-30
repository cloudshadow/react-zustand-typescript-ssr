/**
 * Environment helpers.
 *
 * SSR-safe: every function takes the host explicitly instead of reading
 * `window.location`, so the same code runs on the server and in the browser.
 */

export type Env = 'test' | 'preprod' | 'production';

export function envFromHost(host: string): Env {
  if (
    host.includes('localhost') ||
    host.includes('127.0.0.1') ||
    host.startsWith('local.') ||
    host.endsWith('.test')
  ) {
    return 'test';
  }
  if (host.includes('preprod') || host.includes('staging')) return 'preprod';
  return 'production';
}
