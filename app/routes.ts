import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('info/example', 'routes/example.tsx'),
] satisfies RouteConfig;
