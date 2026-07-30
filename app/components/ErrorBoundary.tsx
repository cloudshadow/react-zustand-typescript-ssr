import { isRouteErrorResponse, useRouteError } from 'react-router';

export function RouteErrorBoundary() {
  const error = useRouteError();

  let title = 'Something went wrong';
  let detail = 'An unexpected error occurred. Please try again.';

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? 'Page not found' : `Error ${error.status}`;
    detail = error.statusText || detail;
  } else if (error instanceof Error && import.meta.env.DEV) {
    detail = error.message;
  }

  return (
    <main style={{ padding: '48px 16px', textAlign: 'center' }}>
      <h1>{title}</h1>
      <p>{detail}</p>
    </main>
  );
}
