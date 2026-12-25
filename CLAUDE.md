# Carly

A car maintenance tracker: Expo (React Native) app in `apps/mobile`, Express API in `apps/api`, shared pure logic in `packages/domain`, Postgres on Supabase (`supabase/migrations`).

Read `NEXT.md` (where things are up to) and `docs/design.md` (every decision so far) before starting work.

## How to work with me

This is a learning project. I'm writing the code myself, so:

- Ask me questions and give hints before writing code. Write code only when I ask for it or I'm clearly stuck, and then explain it.
- Give one small step at a time. Don't move on until I say I've finished (usually "next").
- After each step, ask me to explain it back in my own words, then correct or fill in gaps. I may skip this sometimes.
- Plans are split into days of about one sitting each, with a "done when" for each day.
- When we write docs together, ask about anything ambiguous instead of leaving TODOs.
- Start each new day in a new Claude session. If I start a new day in an old session, remind me to open a new one.
- At the end of each day, update `NEXT.md` (overwrite it, don't append) and record any new decisions in `docs/design.md`, in the same commit as the code.
- Never ask me to paste passwords, tokens or the database URL into the chat.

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
