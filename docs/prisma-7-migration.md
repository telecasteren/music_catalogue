# Prisma 6 → 7 migration plan (server)

**Status (28 December 2026):** steps 1–7 are done on `chore/prisma-7`. Step 8 (deploy) remains.

## Why

- The server runs Prisma **6.19.3**. Prisma 6 has been **unsupported since 19 November 2026**, so it no longer gets security fixes.
- Prisma 7 is maintained until **22 June 2028**.
- Prisma 8 (GA December 2026) would mean rewriting every query, so it's deferred (see `TODO.md`).
- The database schema and data are unchanged by this upgrade. No new migration is created.

## What changes in Prisma 7 (relevant to this project)

| Area               | Prisma 6 (now)                               | Prisma 7                                                                       |
| ------------------ | -------------------------------------------- | ------------------------------------------------------------------------------ |
| Node.js            | ≥ 18.18                                      | **≥ 20.19 or ≥ 22.12** (Prisma recommends 22.x)                                |
| Module format      | CommonJS works                               | Prisma ships as **ES modules**, and the upgrade guide sets `"type": "module"`  |
| Generator          | `prisma-client-js`, JS output                | `prisma-client`, generates **TypeScript**, `output` required                   |
| Connection         | Built-in Rust engine                         | **Driver adapter required**: `@prisma/adapter-pg`                              |
| CLI config         | `url` in `schema.prisma`, `.env` auto-loaded | `prisma.config.ts` with `datasource.url`; the CLI **doesn't auto-load `.env`** |
| `migrate dev`      | Runs `generate` automatically                | Doesn't run `generate`; run it yourself                                        |
| Connection timeout | 5 s                                          | `pg` default: no timeout                                                       |

None of the removed features (`$use` middleware, metrics, `--skip-generate`, automatic seeding) are used here.

## Decisions

1. **Convert the server to ESM.** It's 7 small files, ESM is the setup Prisma documents, and Prisma 8 only supports ESM, so the work isn't wasted.
   - tsconfig: `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`, with `.js` extensions on relative imports. `bundler` resolution only works with a bundler or `tsx`, not with `tsc` + `node dist/`.
   - Dev runner: replace `ts-node-dev` with **`tsx watch`**, because `ts-node-dev` has poor ESM support.
2. **Generate the client into `server/src/generated/prisma`.** The new generator outputs `.ts` files, and `tsconfig` has `rootDir: "src"`, so the client has to live inside `src/` to compile. `server/.gitignore` already ignores this path.
3. **Stop committing generated code.** Remove `server/generated/` from git. The Render build already runs `prisma generate`.
4. **Pin Node to 24.x everywhere.** Node 22 reaches end of life in April 2027.

The earlier failed deploy (rolled back in `f17ce64`) was probably not caused by Node: that code had Prisma 7 with `url` still in `schema.prisma`, which fails with `P1012`, and `PrismaClient` without an adapter.

## Steps

Work on a branch, e.g. `chore/prisma-7`. Every step runs inside `server/` (npm).

### 1. Node version

- Add `"engines": { "node": "24.x" }` to `server/package.json`, and a root `.nvmrc` containing `24`.
- In Render → service → Environment, set `NODE_VERSION=24`, which overrides every other setting. Check the version line in the next deploy log.
- Locally: `nvm use`.

### 2. Packages

```bash
npm install @prisma/client@7 @prisma/adapter-pg@7
npm install -D prisma@7 tsx
npm uninstall ts-node-dev @types/pg pg   # only if nothing else imports pg directly
```

`dotenv` stays. In the root `package.json`, `dev:backend` changes to `cd server && npm run dev`, and the root `ts-node-dev` devDependency can be removed.

### 3. Schema and config

- `prisma/schema.prisma`:
  ```prisma
  datasource db {
    provider = "postgresql"
  }

  generator client {
    provider = "prisma-client"
    output   = "../src/generated/prisma"
  }
  ```
- Rename `previousPrisma.ts` → `prisma.config.ts` (server root) and remove the `seed` line, since the project has no seed script.
- `git rm -r --cached generated` and delete `server/generated/`.

### 4. ESM conversion

- `server/package.json`: `"type": "module"`, `"dev": "tsx watch src/index.ts"`, `"build": "prisma generate && tsc"`, `"start": "node dist/index.js"`.
- `tsconfig.json`: `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`, `"target": "ES2023"`. Remove the stale `include` entry `"../generated/prisma"`.
- Add `.js` to relative imports (`./routes/albums.js`, `../db.js`, `./lib/errors.js`, …).
- Check the generated client's import style compiles under `NodeNext`. If it doesn't, set the generator's import-extension option (see Prisma's `prisma-client` generator reference) and regenerate.

### 5. Client

- Merge the draft `src/prisma.ts` into `src/db.ts`, then delete the draft:
  ```ts
  import "dotenv/config";
  import { PrismaPg } from "@prisma/adapter-pg";
  import { PrismaClient } from "./generated/prisma/client.js";

  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 5000,
  });

  export const prisma = new PrismaClient({ adapter });
  ```
  `connectionTimeoutMillis` restores Prisma 6's 5-second timeout. Neon cold starts can otherwise hang.
- `src/lib/errors.ts`: change the `Prisma` import to `../generated/prisma/client.js`.
- `scripts/delete-albums.ts` creates its own `PrismaClient` without an adapter, which fails in Prisma 7. Import the shared client instead: `import { prisma } from "../src/db.js"`. Run the script with `npx tsx scripts/delete-albums.ts`.

### 6. Generate and verify locally

```bash
npx prisma generate
npx prisma migrate status    # expect "Database schema is up to date", no new migration
npx tsc --noEmit
npm run build && npm start   # runs the compiled ESM output, as Render does
```

`server/.env` points at production, so run the write checks against a throwaway database or a Neon branch. Test the running server (same checks as PR #2):

- `GET /health` → 200, `GET /albums` → 200, `GET /wishlist` → 200
- `POST /wishlist` with `{}` → 400, a duplicate → 409
- `DELETE /albums/abc` → 400, `DELETE /wishlist/999999` → 404. This confirms `P2025` is still raised through the adapter.
- `pnpm dev:all`, then add and delete an album and a wishlist item in the UI
- `npm run prisma` (Studio) opens

### 7. Docs

- `README.md`: after `migrate dev`, run `npx prisma generate`, and remove the `.env`-auto-load assumption.
- `CLAUDE.md`: Prisma 7, ESM server, `tsx` dev runner, generated client path.
- `TODO.md`: tick off the migration.

### 8. Deploy

- Render build command: `npm ci --include=dev && npm run build && npx prisma migrate deploy`. Start command: `npm run start`. Root directory: `server`.
- `DATABASE_URL` stays the same. It must be available at build time, because `prisma generate` now reads it.
- Watch the deploy log for the Node version and `prisma generate` output. Then check the Netlify site end to end.

## Risks and rollback

- **No database risk.** The schema, migrations and `_prisma_migrations` table are untouched, so rolling back is just redeploying the previous commit.
- **ESM conversion** is the riskiest part. Run `npm run build && npm start` locally before deploying, because `tsx` hides module-resolution errors that plain `node` will throw.
- **SSL:** Prisma 7 validates certificates. Neon's certificates are valid, so no change is expected. If `P1010` appears, check `sslmode` in `DATABASE_URL`.

## Sources

- [Upgrade to Prisma ORM 7](https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7)
- [Prisma ORM versioning and support policy](https://www.prisma.io/docs/orm/versioning-and-support)
