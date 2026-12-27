---
name: verify
description: Run all project checks (lint, formatting, frontend build, server type-check). Use before committing, opening a PR, or when asked to verify changes.
---

Run these from the repo root and report each result as pass or fail:

1. `pnpm lint`
2. `pnpm format:check`
3. `pnpm build` (runs `tsc -b` and `vite build`)
4. `cd server && npx tsc --noEmit`

If a check fails, show the relevant output and suggest a fix. Only apply fixes if the user asks. `pnpm format` fixes formatting failures.
