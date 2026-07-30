/**
 * Server-only root data loading.
 *
 * The root loader owns the request context (locale / isMobile / env). Everything
 * user-specific is fetched client-side with TanStack Query, so this loader never
 * needs to forward credentials.
 */
import type { LoaderFunctionArgs } from 'react-router';
import { envFromHost, isMobileUserAgent, resolveLocale } from '@/utils';
import type { RequestContext } from '@/types';

export interface RootData extends RequestContext {
  // Extend here with app-specific server data (e.g. feature flags, auth context).
}

export function resolveRequestContext(request: Request): RequestContext {
  const host = request.headers.get('host') ?? new URL(request.url).host;
  return {
    locale: resolveLocale(request.headers.get('Accept-Language')),
    isMobile: isMobileUserAgent(request.headers.get('User-Agent') ?? ''),
    env: envFromHost(host),
  };
}

export async function loadRootData({ request }: LoaderFunctionArgs): Promise<RootData> {
  return resolveRequestContext(request);
}
