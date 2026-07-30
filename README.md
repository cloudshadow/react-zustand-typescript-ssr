# StartKit-SSR

React Router 8 **Framework Mode** template for pages that need server-side
rendering — i.e. pages that must be crawlable, or that need request-time data
(locale, feature flags, auth guards) baked into the first HTML response.

> Need a page with **no** SSR (an in-app WebView panel, an internal tool)?
> Use **StartKit-SPA** instead. It drops the Node runtime and the SSR-safe rules
> entirely.

## Stack

| Layer | Choice |
|---|---|
| Framework | React 19 + react-router 8 (Framework Mode, `ssr: true`) |
| Build | Vite 7 |
| Styling | Linaria 8 (zero-runtime, build-time CSS extraction) |
| Server state | TanStack Query 5 |
| Client state | Zustand 5 |
| Tests | Vitest 3 + Testing Library + jsdom |
| Package manager | Bun |
| Runtime | Node >= 22.22.0 (`react-router-serve`) |

## Commands

```bash
bun install
bun run dev         # local dev server
bun run build       # production build
bun run start       # serve the build (Node)
bun run typecheck   # react-router typegen + tsc
bun run test        # Vitest
bun run lint        # ESLint
```

> **Do not run `bun test`.** That invokes Bun's own test runner, not Vitest.
> Always use `bun run test`.

## Directory layout

Organised **by type**, so the business folders below are identical in
StartKit-SPA — business code moves between the two templates unchanged.

```
app/
├── root.tsx             # <html> shell, root loader, providers
├── root.server.ts       # server-only: locale + env resolved from request headers
├── routes.ts            # route table
├── app.css              # global reset only
├── routes/              # route modules
├── api/                 # plain fetch functions, no framework deps
├── queries/             # TanStack Query hooks + query keys
├── stores/              # Zustand slices
├── hooks/               # shared hooks
├── components/          # shared components
├── styles/              # Linaria design tokens
├── types/
└── utils/               # pure, SSR-safe helpers
```

## The three rules that matter

### 1. Data loading: loader vs TanStack Query

> **`loader` owns request-scoped context and auth guards.
> TanStack Query owns every piece of business data.**

"Auth guards" means route-level redirects (send an anonymous visitor to the
login page). Token exchange is deliberately *not* part of this template.

Split on the question *"is this user data?"*. Business data stays client-side,
which is why no loader here ever needs to forward credentials.

```tsx
// ✅ business data — client-side, cached, re-fetchable
const { data } = usePosts();

// ✅ request context — server-side, in the root loader
const { locale, isMobile } = useRootData();
```

### 2. Everything must be SSR-safe

The server evaluates every module. Never touch `window` / `document` /
`localStorage` at module scope — ESLint enforces this. Use `useEffect`, an event
handler, or a lazy initialiser:

```ts
// ❌ crashes during SSR
const token = localStorage.getItem('token');

// ✅
const [token] = useState(() => localStorage.getItem('token'));
```

### 3. Desktop / mobile split: trust the server's verdict

`isMobile` is decided **once, on the server**, from the User-Agent header and
exposed through `useRootData()`. Re-detecting it in the browser produces a
different answer for some clients and breaks hydration.

```tsx
const { isMobile } = useRootData();   // ✅
const isMobile = /iPhone/.test(navigator.userAgent);  // ❌ hydration mismatch
```

**Import the shared style module eagerly** in the route file while keeping the
components lazy — see `app/routes/home.tsx`. Linaria emits its CSS as a side
effect of the module declaring the styles; if that module is only reachable
through a lazy chunk, React Router cannot attach the CSS to the route and the
first paint arrives unstyled.

## RTL

Handled entirely in the style layer — there is no `isRtl` flag in JS.

1. **Prefer CSS logical properties**: `margin-inline-start`, `padding-inline-end`,
   `border-inline-start`, `inset-inline-start`. Linaria autoprefixes them.
2. **Fall back to `[dir='rtl'] &`** for what logical properties cannot express
   (transforms, background positions, …).

`<html dir>` is set by the server from the Accept-Language header.

## Deployment

Multi-stage `Dockerfile`: Bun installs and builds, `node:22-alpine` runs
`react-router-serve`. Bun does **not** replace Node at runtime.

## Known quirks

- `vitest run` may print *"something prevents Vite server from exiting"* after a
  successful run. The exit code is still `0`; it is a teardown quirk, not a
  failure.
- The `@` alias must be declared in **both** `tsconfig.json` (for the type
  checker) and `vite.config.ts` (for the bundler) — Vite 7 does not read
  `paths` from tsconfig. StartKit-SPA uses the same `@` alias, so business code
  copies between the two templates unchanged.
