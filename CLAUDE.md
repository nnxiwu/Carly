# Carly

A car maintenance tracker: Expo (React Native) app in `apps/mobile`, Express API in `apps/api`, shared pure logic in `packages/domain`, Postgres on Supabase (`supabase/migrations`).

Read `docs/design.md` (every decision so far) before starting work.

## Conventions

- Code uses full domain names: `maintenanceItem` / `MaintenanceItem` / `maintenance-items`, `serviceRecord` / `ServiceRecord` / `service-records`. Never `item` or `record` on their own.
- File names: kebab-case in `apps/mobile`, camelCase in `apps/api` and `packages/domain`.
- ESLint (with `--fix` on commit) enforces function declarations for named functions, `type` on type-only imports, and no deep imports from `@carly/domain`.
- Migrations are never edited once applied; every schema change is a new file. Push with `npx supabase db push --remote`.
- Install app packages from inside `apps/mobile` with `npx expo install`.

## Commands

- API: `npm run dev -w @carly/api` (port 3000)
- App: `npx expo start` from `apps/mobile`, then `w` for web
- Checks (also run by the pre-push hook and CI): `npm test -w @carly/domain`, `npm run typecheck -w @carly/api`, `npx eslint .`, `npm run lint -w mobile`
