import type { LoaderFunctionArgs } from 'react-router';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterData {
  copyright: string;
  links: FooterLink[];
}

/**
 * Loads footer data server-side.
 *
 * Replace the placeholder return with a real API call. Returning null degrades
 * gracefully — the Footer component renders nothing rather than crashing.
 */
export async function loadFooter(_args: LoaderFunctionArgs): Promise<FooterData | null> {
  try {
    return {
      copyright: `© ${new Date().getFullYear()} My App`,
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
      ],
    };
  } catch {
    return null;
  }
}
