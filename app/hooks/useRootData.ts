import { useRouteLoaderData } from 'react-router';
import type { RootData } from '@/root.server';

/**
 * Access the request context resolved by the root loader.
 *
 * Always read `isMobile` from here -- never re-detect it from `navigator` on the
 * client (D20). The server already decided which of the desktop/mobile
 * component pair to render; re-deciding in the browser risks a mismatch.
 */
export function useRootData(): RootData {
  const data = useRouteLoaderData<RootData>('root');
  if (!data) {
    throw new Error('useRootData() called outside of the root route tree');
  }
  return data;
}
