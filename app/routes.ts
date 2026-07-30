import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  layout('layouts/shell.tsx', [
    index('routes/home.tsx'),
    route('info/example', 'routes/example.tsx'),
  ]),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
