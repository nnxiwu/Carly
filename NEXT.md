# Next

Overwrite this file at the end of every session. Don't append.

Last session: Day 20 done, the API is hosted on Render (the address is in the Render dashboard and `apps/mobile/.env`). It has a production start command, its own secrets in Render, and the app signs in with the API stopped on the laptop.

Next step: Day 21, install the app on the phone for free. Set the app's name and bundle ID, then install a release build with Xcode, a cable and a free Apple account. Done when it works on the phone with the laptop closed.

- A free install stops opening after 7 days and has to be reinstalled. The paid Apple Developer Program waits until push reminders.
- Try `npx expo run:ios --device --configuration Release` from `apps/mobile`. Not tested with a free account yet.
- After that, two days on matching the app to the design (https://claude.ai/artifact/HSqKGdnWBm1jYUuzzRwyf1), before any new features. App only, no API changes. This includes a proper date picker.
- Before Day 23, redesign the timeline and design the item details (care note, past services, delete). The design doesn't cover them properly yet.

Put off until later: the car condition widget, which isn't in the design.

Known issue: on iPhone, the log service sheet is a bit jumpy when the keyboard opens. Likely fixes are iPhone's built-in sheet or a keyboard library.

Notes:

- `typescript` is kept on 6.x (`^6.0.3`) because `ts-jest` doesn't support TypeScript 7 yet. Don't upgrade it until `ts-jest` does.
- Due today counts as "due soon". Overdue starts the day after.
- The Supabase CLI targets a local database by default. Always pass `--remote`, for example `npx supabase db push --remote`.
- The database is in Seoul (the "asia-pacific" group picked it). Moving it later means export and import.
- `tsx` runs the API but doesn't check types. The pre-push hook runs `npm run typecheck` for the API and the domain tests; CI checks formatting, types and tests.
- Render redeploys the API on every push to `main`. The free version sleeps after 15 minutes without requests, and the next request wakes it, which takes about a minute. Logs and secrets are in the Render dashboard.
- The hosted API and the laptop's API use the same database, so test data shows up in both.
- To work on the API locally, set `EXPO_PUBLIC_API_URL` back to the laptop's address and restart Expo with `--clear`.
- Start the API in its own terminal with `npm run dev -w @carly/api`, from the repo root. It runs on port 3000 (stop the other Next.js project first). `.env` is only read at startup.
- Start the app from `apps/mobile` with `npx expo start`, then press `w` for the web version. After editing `apps/mobile/.env`, restart with `npx expo start --clear`, since `EXPO_PUBLIC_API_URL` is baked in at startup.
- The API's CORS setting only allows `http://localhost:8081`. If Expo starts on another port, every call from the browser fails.
- Paths passed to `apiFetch` must start with `/` (`"/auth/refresh"`), because the client glues them straight onto the base URL.
- On a real iPhone, `localhost` means the phone itself. When using the laptop's API, the app needs your computer's address on the Wi-Fi network (for example `http://192.168.x.x:3000`). The iPhone hotspot doesn't give the laptop a usable address, so test on a normal Wi-Fi network.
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
- ESLint: `apps/mobile/eslint.config.js` (Expo's config) for the app, and the root `eslint.config.js` for `apps/api` and `packages/domain`. Both remove unused imports on `--fix`, require `type` on type-only imports, prefer function declarations (`func-style`), and block deep imports like `@carly/domain/src/status`. lint-staged runs ESLint then Prettier on commit (`--concurrent false` keeps them in order), and CI lints both halves.
- Install app packages from inside `apps/mobile` with `npx expo install`. Run from the repo root, it adds them to the root `package.json` instead.
- Don't split `package-lock.json` between commits by hand. If two installs need separate commits, undo one, commit, then reinstall.
- Install the VS Code ESLint extension to see lint errors, including custom messages, as you type.
- Requests to `POST /maintenance-items/:id/service-records` need `-H "Time-Zone: Australia/Melbourne"` when sent with `curl`.
- If web shows "Requiring unknown module" just after adding a file, wait a few seconds and reload.
