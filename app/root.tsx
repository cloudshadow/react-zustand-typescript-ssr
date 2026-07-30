import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLoaderData } from 'react-router';
import type { LinksFunction, LoaderFunctionArgs } from 'react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import stylesheet from './app.css?url';
import { loadRootData } from './root.server';
import { getQueryClient } from '@/queries/queryClient';
import { RouteErrorBoundary } from '@/components/ErrorBoundary';

export const links: LinksFunction = () => [{ rel: 'stylesheet', href: stylesheet }];

export async function loader(args: LoaderFunctionArgs) {
  return loadRootData(args);
}

/**
 * `shouldRevalidate: false` -- the root loader only carries request-scoped facts
 * (locale, isMobile) and CMS copy, none of which change during client-side
 * navigation. This avoids refetching the copy on every route change.
 */
export function shouldRevalidate() {
  return false;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const data = useLoaderData<typeof loader>() as Awaited<ReturnType<typeof loader>> | undefined;
  const lang = data?.locale.languageCode ?? 'en-US';
  const dir = data?.locale.dir ?? 'ltr';

  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={getQueryClient()}>
      <Outlet />
    </QueryClientProvider>
  );
}

export const ErrorBoundary = RouteErrorBoundary;
