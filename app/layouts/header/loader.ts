import type { LoaderFunctionArgs } from 'react-router';

export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderData {
  appName: string;
  navLinks: NavLink[];
}

/**
 * Loads header data server-side.
 *
 * Replace the placeholder return with a real API call, e.g. fetch nav config
 * from a CMS or a config service. Returning null degrades gracefully — the
 * Header component renders nothing rather than crashing the page.
 */
export async function loadHeader(_args: LoaderFunctionArgs): Promise<HeaderData | null> {
  try {
    return {
      appName: 'StartKit',
      navLinks: [
        { label: 'Home', href: '/' },
        { label: 'Example', href: '/info/example' },
      ],
    };
  } catch {
    return null;
  }
}
