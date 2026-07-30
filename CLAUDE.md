# StartKit-SSR — conventions

React Router 8 **Framework Mode** (`ssr: true`) app for pages that need SSR
and server-side data loading. For pages that need no SSR at all, use
**StartKit-SPA** instead.

## Where things live

| Path | Responsibility |
|---|---|
| `app/root.tsx` | `<html>` shell, root loader, providers |
| `app/root.server.ts` | **Server only.** Request context (locale / isMobile / env) resolved from request headers |
| `app/routes.ts` | Route table |
| `app/routes/` | Route modules |
| `app/api/` | Plain `fetch` functions. **No framework imports** — must stay unit-testable |
| `app/queries/` | TanStack Query hooks + `queryKeys` registry |
| `app/stores/` | Zustand slices. Client-only UI state |
| `app/hooks/` | Shared hooks |
| `app/components/` | Shared components |
| `app/styles/` | Linaria design tokens (`theme.ts`) |
| `app/types/` | Shared types |
| `app/utils/` | Pure helpers. Must be SSR-safe |
| `app/app.css` | Global reset only. Component styles go in Linaria |

## Naming rule (please follow — it is what makes a domain greppable)

Layering is **by type**, so one feature is spread across several folders. Use the
**same word stem** in every layer so `grep -ril <stem> app/` finds the whole
feature in one pass:

| Layer | File |
|---|---|
| `app/api/` | `posts.ts` |
| `app/queries/` | `usePosts.ts` |
| `app/stores/` | `postsStore.ts` |
| `app/components/` | `PostCard.tsx` |

Do **not** rename mid-stack (`api/items.ts` + `queries/usePostList.ts` for the
same feature) — it makes the feature undiscoverable without reading everything.

## The three rules

### 1. Data loading

> **`loader` owns request-scoped context and auth guards.
> TanStack Query owns every piece of business data.**

Split on *"is this user data?"*. Business data stays client-side, so no loader
here ever forwards credentials. "Auth guards" means route-level redirects only —
token exchange is project-specific and deliberately not in this template.

### 2. Everything must be SSR-safe

The server evaluates every module. Never touch `window` / `document` /
`localStorage` at module scope — ESLint enforces this.

```ts
const token = localStorage.getItem('t');            // ❌ crashes during SSR
const [token] = useState(() => localStorage.getItem('t'));  // ✅
```

### 3. Desktop / mobile split

`isMobile` is decided **once on the server** from the User-Agent header and read
via `useRootData()`. Re-detecting it in the browser breaks hydration.

When splitting a route into `index.tsx` / `mobile.tsx`, **import the shared style
module eagerly in the route file** while keeping the components lazy — see
`app/routes/home.tsx`. Linaria emits CSS as a side effect of the module declaring
the styles; if that module is only reachable through a lazy chunk, React Router
cannot attach the CSS to the route and the first paint arrives unstyled.

## Two places that must stay in sync

1. **Path alias `@`** — `tsconfig.json` (`paths`) *and* `vite.config.ts`
   (`resolve.alias`). Vite 7 does not read `paths` from tsconfig.
2. **`Cache-Control`** — SSR output varies by cookie and Accept-Language, so
   responses must be `private, no-store`. Never put these pages behind a public
   CDN cache.

## Commands

```bash
bun install
bun run dev / build / start / typecheck / test / lint
```

**Never `bun test`** — that runs Bun's own runner, not Vitest. Use `bun run test`.

## Gotchas

- `vitest run` may warn *"something prevents Vite server from exiting"*. Exit
  code is still `0`.
- Do **not** set `ssr: false` in `react-router.config.ts` to "make it a SPA".
  SPA mode forbids route loaders and only runs the root loader at build time,
  which would freeze request-scoped data to build-time defaults. Use
  StartKit-SPA instead.
