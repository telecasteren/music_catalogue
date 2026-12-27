# GrammoFon – music catalogue

A personal vinyl catalogue and wishlist.

- Frontend: React 19, Vite, MUI (`src/`). Deployed to Netlify, which proxies `/albums` and `/wishlist` to the backend (`netlify.toml`).
- Backend: Express 5, Prisma 6, Neon Postgres (`server/`). Deployed to Render.

## Commands

The root uses **pnpm 10.32.1** (pinned via `packageManager`). `server/` uses **npm** and has its own `package-lock.json`.

- `pnpm dev:all`: frontend on :5173 and backend on :4000
- `pnpm lint`, `pnpm format`, `pnpm format:check`, `pnpm build`
- Server type-check: `cd server && npx tsc --noEmit`
- Run the `/verify` skill before committing.

## Structure

```
src/
  api/          createResourceApi + albumsApi / wishlistApi
  hooks/        useResource, useSearch, usePagination, useFlashMessage
  components/
    ui/         generic components with no domain knowledge
    catalogue/  catalogue feature
    wishlist/   wishlist feature
  lib/          pure helpers (sortBy, filterByQuery, formatGenre)
  constants/    static data (genres)
  theme/        MUI theme + CSS variables (single source of colours)
  styles/       plain CSS for layout, imported via styles/index.css
server/src/
  db.ts         shared PrismaClient
  lib/          errors (HttpError, errorHandler), entries (validation)
  routes/       one router per resource
```

## Conventions

- Keep the app simple. Reuse the existing hooks and `components/ui` before adding new abstractions.
- Don't write explanatory comments. Comment only behaviour that is genuinely non-obvious.
- Colours live only in `src/theme/theme.ts`. Style MUI through the theme; don't use `!important` overrides.
- Components use PascalCase file names and named exports.
- Arrays passed to `useSearch` (search fields) are module-level constants so the memo stays stable.
- Prettier defaults (`.prettierrc` is `{}`).

## Gotchas

- Express 5 forwards errors from async handlers. Routes `throw new HttpError(status, message)` and `errorHandler` maps them. `errorHandler` must keep all 4 parameters, because that's how Express recognises an error handler.
- The frontend shows the server's `{ error }` message to users, so keep it readable.
- A new API endpoint needs a Vite proxy entry (`vite.config.ts`) and a Netlify redirect (`netlify.toml`).
- `server/generated/prisma` is generated code; don't edit it. `server/src/prisma.ts` and `server/previousPrisma.ts` are drafts for the Prisma 7 migration: see `docs/prisma-7-migration.md`.
