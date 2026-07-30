import { lazy, Suspense } from 'react';
import { useRootData } from '@/hooks';

/**
 * Desktop / mobile split (D20).
 *
 * `isMobile` comes from the root loader, i.e. the SERVER's User-Agent decision.
 * Never re-detect it here: the server already rendered one of the two
 * components, and a different client-side verdict would break hydration.
 *
 * IMPORTANT -- the shared style module is imported EAGERLY below while the
 * components stay lazy. Linaria emits its CSS as a side effect of the module
 * that declares the styles; if that module were only reachable through the lazy
 * chunks, React Router could not associate the CSS with this route and the
 * first paint would arrive unstyled. Importing it here puts the CSS in the
 * route chunk (so it is linked in the SSR HTML) while the desktop-only and
 * mobile-only component code still ships separately.
 */
import './home/styles';

const Desktop = lazy(() => import('./home/index'));
const Mobile = lazy(() => import('./home/mobile'));

export default function Home() {
  const { isMobile } = useRootData();
  return <Suspense fallback={null}>{isMobile ? <Mobile /> : <Desktop />}</Suspense>;
}
