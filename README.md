# Carly

Carly is a mobile app that helps everyday drivers look after their car. It remembers when each part was last serviced, works out when it's next due, and shows what needs doing first.

Built with Expo (React Native), Express and Postgres, in TypeScript.

<p>
  <img src="docs/screenshots/sign-in.png" width="160" alt="Sign in screen with a hand-drawn car logo, and email and password fields" />
  <img src="docs/screenshots/home.png" width="160" alt="Home screen with overdue brake pads, tyre pressure due soon, and a timeline of the next three months" />
  <img src="docs/screenshots/item-details.png" width="160" alt="Brake pads details, with a care note and past services" />
  <img src="docs/screenshots/log-service.png" width="160" alt="Log service sheet for brake pads, with date and notes fields" />
  <img src="docs/screenshots/after-logging.png" width="160" alt="Confirmation screen saying nice one, with the next due date" />
</p>

## Features

- Groups maintenance items by overdue, due soon, OK and unknown
- Logs a service with a date and notes, and keeps the full history
- Records things without a due date, such as fuel, in one tap
- Explains how to look after each part
- Keeps your data private to your account

## Project structure

```text
carly/
├── apps/
│   ├── mobile/src/          Mobile app
│   │   ├── app/             Screens and routing
│   │   ├── components/      UI components
│   │   ├── api/             API client and data hooks
│   │   ├── auth/            Session management
│   │   └── theme/           Design tokens
│   └── api/src/             REST API
│       ├── routes/          Route handlers
│       ├── middleware/      Authentication, validation and error handling
│       ├── auth/            Password hashing and tokens
│       └── db/              Database connection
├── packages/domain/         Shared domain logic
├── supabase/migrations/     Database schema and seed data
└── docs/                    Design documentation
```

## Run it yourself

You need Node 22 and a [Supabase](https://supabase.com) project.

1. Install the packages and create your settings files:

   ```bash
   npm install
   cp apps/api/.env.example apps/api/.env
   cp apps/mobile/.env.example apps/mobile/.env
   ```

2. Fill in both `.env` files. Set `EXPO_PUBLIC_API_URL` to `http://localhost:3000`, or to your computer's Wi-Fi address (such as `http://192.168.1.20:3000`) if you're using a phone.

3. Create the database tables:

   ```bash
   npx supabase login
   npx supabase link --project-ref YOUR_PROJECT_REF
   npx supabase db push --remote
   ```

4. Start the API:

   ```bash
   npm run dev -w @carly/api
   ```

5. In a second terminal, start the app:

   ```bash
   cd apps/mobile
   npx expo start
   ```

Press `w` for the web version, or scan the QR code to open it in Expo Go.
