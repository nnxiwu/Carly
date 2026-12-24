# Next

Overwrite this file at the end of every session. Don't append.

Last session: Day 16 done, the design system. `docs/brand.md` describes the look and `apps/mobile/src/theme/tokens.ts` holds the colours, spacing, radius and type scale. The fonts (Mansalva and Averia Sans Libre) load in the root layout. The five shared components are built: `ScreenContainer`, `TextField` (with Show/Hide for passwords), `PrimaryButton` (with a loading state), `ErrorMessage` and `StatusBadge`. Sign in uses the first four, but isn't laid out yet.

Next step: Day 17, the signed-out screens.

- Day 17: sign in, register, and the loading and "Try again" states in the root layout. Start with sign in: nothing has any space around it (the password box touches the button), so add a `gap`, a "Carly" headline and a styled link. Done when all four use the shared components and signing in, registering and trying again still work.
- Day 18: Home. Maintenance items grouped by urgency, logging a service, and history with a delete confirmation that works on web and iPhone. Done when every action still works in the new design.
- Day 19: tidy up. Remove the Expo template leftovers (old theme files, tabs, Explore screen), run every check, and test the whole app on web. Done when nothing from the template is left and all checks pass.

Decide before building:

- Day 17: how to show drawings such as the car (possibly `react-native-svg`), and whether register gets an "At least 8 characters" hint.
- Day 18: whether Home gets the timeline, the "nice one!" screen after logging and rows that expand, and whether the date becomes a proper date picker.
- Day 19: whether to replace the tabs with a plain `Stack`.

Notes:

- `typescript` is kept on 6.x (`^6.0.3`) because `ts-jest` doesn't support TypeScript 7 yet. Don't upgrade it until `ts-jest` does.
- Due today counts as "due soon". Overdue starts the day after.
- The Supabase CLI targets a local database by default. Always pass `--remote`, for example `npx supabase db push --remote`.
- The database is in Seoul (the "asia-pacific" group picked it). Moving it later means export and import.
- `tsx` runs the API but doesn't check types. The pre-push hook runs `npm run typecheck` for the API and the domain tests; CI checks formatting, types and tests.
- Start the API in its own terminal with `npm run dev -w @carly/api`, from the repo root. It runs on port 3000 (stop the other Next.js project first). `.env` is only read at startup.
- Start the app from `apps/mobile` with `npx expo start`, then press `w` for the web version. After editing `apps/mobile/.env`, restart with `npx expo start --clear`, since `EXPO_PUBLIC_API_URL` is baked in at startup.
- The API's CORS setting only allows `http://localhost:8081`. If Expo starts on another port, every call from the browser fails.
- Paths passed to `apiFetch` must start with `/` (`"/auth/refresh"`), because the client glues them straight onto the base URL.
- On a real iPhone, `localhost` means the phone itself. The app needs your computer's address on the Wi-Fi network (for example `http://192.168.x.x:3000`). The iPhone hotspot doesn't give the laptop a usable address, so test on a normal Wi-Fi network.
- To get back to signed out on web without the button, delete `carly.refreshToken` in DevTools (Application, then Local Storage).
- Protected routes must lead to real screens, not a bare group. The `(auth)` screens are listed by name in the root layout for that reason.
- Each login creates its own row in `refresh_tokens`, so logging out on one device doesn't affect the others.
- Test users `test@example.com`, `second@example.com` and `third@example.com` exist in the database.
- Shell variables (`$TOKEN`, `$ITEM_ID`, `$RECORD_ID`) only exist in the terminal window where you set them. Check one with `echo $TOKEN`. Get IDs with `jq -r`, for example `jq -r '.[0].id'`. The record routes are `/maintenance-items/$ITEM_ID/service-records` and `/service-records/$RECORD_ID`.
- Known limitation: registration reveals whether an email exists. Mitigations later: rate limiting and Supabase Auth with email verification.
- Cleanup of old `refresh_tokens` rows (expired or revoked) is still to do, on a schedule.
- To call a protected route with `curl`, log in with a one-line command that saves the access token in a shell variable (`TOKEN=$(curl ... | sed ...)`), then send `-H "Authorization: Bearer $TOKEN"`. Keep tokens out of chats and commits. A `\` at the end of a line must be the last character, or the command breaks.
- Only the 401 code `unauthorized` (from `requireAuth`) triggers a refresh. Login and refresh send other codes, so they never trigger one (otherwise a failed refresh would wait for itself forever).
- To test token expiry, set `ACCESS_TOKEN_SECONDS` in `apps/api/src/auth/tokens.ts` to 10. Never commit that.
- The sign-out button on the home screen is temporary. It moves when the real screens are designed.
- ESLint: `apps/mobile/eslint.config.js` (Expo's config) for the app, and the root `eslint.config.js` for `apps/api` and `packages/domain`. Both remove unused imports on `--fix`, require `type` on type-only imports, prefer function declarations (`func-style`), and block deep imports like `@carly/domain/src/status`. lint-staged runs ESLint then Prettier on commit (`--concurrent false` keeps them in order), and CI lints both halves.
- Install app packages from inside `apps/mobile` with `npx expo install`. Run from the repo root, it adds them to the root `package.json` instead.
- Don't split `package-lock.json` between commits by hand. If two installs need separate commits, undo one, commit, then reinstall.
- Install the VS Code ESLint extension to see lint errors, including custom messages, as you type.
- Requests to `POST /maintenance-items/:id/service-records` need `-H "Time-Zone: Australia/Melbourne"` when sent with `curl`.
- `StatusBadge` hasn't been checked on an iPhone yet. Its icons come from Apple's set there, so look at them on Day 18.
- `npx tsc --noEmit` in `apps/mobile` shows one error, in the template's `app-tabs.web.tsx`. It goes away when the tabs are removed.
- If web shows "Requiring unknown module" just after adding a file, wait a few seconds and reload.
- `app.json` still has `userInterfaceStyle: "automatic"`. Change it to `light` during the design phase, since the first version is light only.
