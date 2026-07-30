# Duplicated code

The SSR and SPA templates deliberately share **no** npm package. They are
scaffolds, not a runtime library: each generated project evolves on its own, and
a shared package would trade that independence for cross-repo version coupling.

The cost is that the files below exist in both templates. When you change one,
check the other.

| # | This template | StartKit-SPA | Notes |
|---|---|---|---|
| 1 | `app/utils/env.ts` | `src/utils/env.ts` | Environment detection from request host |
| 2 | `app/utils/locale.ts` | `src/utils/locale.ts` | SSR version reads the `Accept-Language` header; SPA version reads `navigator.language` |
| 3 | `app/utils/format.ts` | `src/utils/format.ts` | Identical |
| 4 | `app/styles/theme.ts` | `src/styles/theme.ts` | Identical |
| 5 | `app/api/http.ts` | `src/api/http.ts` | Identical |
| 6 | `app/types/index.ts` | `src/types/index.ts` | SSR adds `RequestContext` |
| 7 | `app/queries/queryClient.ts` | `src/queries/queryClient.ts` | SPA version needs no `typeof window` guard |

## Divergences that are intentional

- **SSR-safe guards.** Only this template needs them. The SPA template may read
  `window` / `document` freely.

## Why the drift risk is lower than it looks

Most of the above becomes *project-owned* code the moment a project is
generated — the template only ships the pattern plus one worked example. What
genuinely needs syncing is the template baseline, and baseline changes go
through review anyway.

## Moving code between the templates

Both templates use the same `@/` path alias, so the files above can be copied
across verbatim. Only the two genuinely divergent ones (`utils/locale.ts` and
`queries/queryClient.ts`) need edits.
