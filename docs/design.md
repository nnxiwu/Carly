# Carly: Design

Carly is a car maintenance tracker. It records when each part of a car was last serviced, works out when it's next due, and shows what's due soon or overdue. It runs on iPhone first, with a web version from the same code.

## Scope

### MVP

- Register, sign in and sign out with email and password
- One car, with a default list of maintenance items copied for each user
- A service history for each item, where records can be added and deleted
- A due date and status for each item, worked out from its history
- Track-only items, such as fuel, which have no due date or status
- A short care note for each item

### Phase 2

- Service visits: log several items at once
- Full service: a kind of visit with its own yearly reminder, instead of an item
- Km-based intervals
- Add and edit maintenance items, and edit service records
- API tests

### Phase 3

- Push reminders
- iOS home-screen widget

### Before the App Store release

- Replace the hand-built authentication with Supabase Auth and emailed sign-in codes

### Later

- Android, offline support, multiple cars, fuel details

## Architecture

| Part     | Technology                                     | Location              |
| -------- | ---------------------------------------------- | --------------------- |
| App      | Expo (React Native), TypeScript                | `apps/mobile`         |
| API      | Node.js, Express, TypeScript, hosted on Render | `apps/api`            |
| Domain   | Shared TypeScript types and pure functions     | `packages/domain`     |
| Database | Postgres on Supabase                           | `supabase/migrations` |

- The app only gets data through the API, never directly from Supabase.
- `packages/domain` has no React, Express or database code. It takes today's date as an argument.
- Last done, due date and status are always calculated, never stored.
- The API uses plain SQL with parameters, and validates every request body with zod.
- Row Level Security is on for every table with no policies, so only the API can reach the data.
- Every schema change is a new migration.
- Development and production share one database.

### App

- Only `src/api` calls the API. It uses TanStack Query for server data, and the cache is cleared on sign-out or when the session expires.
- Work that must follow a mutation goes in the hook's own `onSuccess`.
- UI state is plain React state. There is no global store.
- Routes are protected in the root layout by auth status. A guard must lead to a real screen, not a route group.
- File names are kebab-case in `apps/mobile`, and camelCase in `apps/api` and `packages/domain`.

## User interface

The look is described in `docs/brand.md`, and its values are in `apps/mobile/src/theme/tokens.ts`.

- Colour tokens are named by their job, so dark mode can be added later. The app is light mode only for now.
- Shared components don't set outside spacing. The screen decides it.
- Form fields use text of at least 16, because iPhone Safari zooms in on anything smaller.
- Forms and confirmations open in the shared `Sheet`, which closes only when the action succeeds or the user cancels.
- Deleting a service record always asks for confirmation.
- `DateField` has separate phone and web versions.
- Drawings are in `components/drawings`, grouped by what they show. Every full-colour car seen from the side is built from the same parts.
- If a refresh fails, Home keeps showing the data it already has.

## Authentication

Authentication is hand-built for now. Its code is in `apps/api/src/auth` and `apps/mobile/src/auth`.

- Passwords are hashed with argon2id.
- Access tokens are signed JWTs that last 15 minutes. The app keeps them in memory.
- Refresh tokens are random, last 30 days and are stored only as a SHA-256 hash. Each refresh replaces the old token.
- The app keeps the refresh token in secure storage. On web it uses `localStorage`, which is for development only.
- After a 401 with the code `unauthorized`, the app refreshes once and retries. Requests made at the same time share one refresh.
- The user ID comes only from the access token, and every query filters by it.
- Failed sign-ins return the same message whether or not the email exists.

## API

Every endpoint except `/auth` needs an access token. Errors look like `{ error: { code, message } }`.

| Endpoint                                                     | Purpose                                         |
| ------------------------------------------------------------ | ----------------------------------------------- |
| `POST /auth/register`                                        | Create an account and return tokens             |
| `POST /auth/login`                                           | Sign in and return tokens                       |
| `POST /auth/refresh`                                         | Exchange a refresh token for new tokens         |
| `POST /auth/logout`                                          | Revoke a refresh token                          |
| `GET /maintenance-items`                                     | List the user's items with their history        |
| `POST /maintenance-items/:maintenanceItemId/service-records` | Add a service record (`date`, optional `notes`) |
| `DELETE /service-records/:serviceRecordId`                   | Delete a service record                         |

- The app sends its time zone in a `Time-Zone` header. Adding a service record needs it, to reject dates in the future.
- `GET /maintenance-items` adds any missing default items for the user.
- Something that doesn't exist and something that belongs to another user both return 404.

## Dates and status

- Service dates are `YYYY-MM-DD` text everywhere, and are never converted between time zones. Timestamps are stored in UTC.
- The due date is the last service date plus the interval in months. If the month is too short, it's the last day of that month.

| Status     | Meaning                              |
| ---------- | ------------------------------------ |
| `overdue`  | The due date has passed              |
| `due-soon` | Due today or within the next 30 days |
| `ok`       | Due in more than 30 days             |
| `unknown`  | Never logged                         |
| None       | Track-only                           |

## Data model

| Table                       | Holds                                                         |
| --------------------------- | ------------------------------------------------------------- |
| `users`                     | Email and password hash                                       |
| `refresh_tokens`            | Hash, expiry and revoked time for each session                |
| `maintenance_items`         | Each user's items: name, interval, care note and order        |
| `service_records`           | Date and notes for each service, linked to a maintenance item |
| `default_maintenance_items` | The starting list copied to each user                         |

An interval is either a number of months or none (track-only).

### Default items

| Item                  | Interval   |
| --------------------- | ---------- |
| Full service          | 12 months  |
| Engine oil and filter | 12 months  |
| Tyre pressure check   | 1 month    |
| Tyre rotation         | 6 months   |
| Tyres replaced        | 48 months  |
| Battery               | 48 months  |
| Coolant               | 24 months  |
| Brake fluid           | 24 months  |
| Brake pads            | 24 months  |
| Light bulbs           | 36 months  |
| Wiper blades          | 12 months  |
| Fuel                  | Track-only |

These are estimates. The owner's manual takes priority.

## Known limitations

- Registration reveals whether an email already has an account.
- There is no rate limiting, password reset or email verification.
- Old refresh tokens aren't cleaned up yet.
- Default items are added again if missing. This must change before users can delete or rename items.
