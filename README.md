# Home ABA

A web app that helps parents apply ABA (Applied Behavior Analysis) techniques at home:
step-by-step guided routines, an ABC-style progress tracker, and practice reminders.

Not a replacement for guidance from a child's BCBA or care team — it's a companion
for practicing techniques between sessions.

## Structure

- `server/` — Node + Express + Prisma (SQLite by default, swap to Postgres for production) API with
  email/password auth (JWT), routine content, progress logs, and reminders.
- `client/` — React + Vite + TypeScript + Tailwind frontend, responsive for mobile and desktop.

## Getting started

### 1. Server

```bash
cd server
npm install
cp .env.example .env   # already done if you cloned this repo as-is
npx prisma migrate dev --name init
npm run seed            # loads the ABA technique routines
npm run dev              # http://localhost:4000
```

### 2. Client

```bash
cd client
npm install
npm run dev               # http://localhost:5173, proxies /api to the server
```

Register an account in the browser, then explore Routines, Progress, and Reminders.

## Notes for going to production

- Swap `server/prisma/schema.prisma` datasource to `postgresql` and point `DATABASE_URL`
  at a managed Postgres instance for real cloud sync across devices.
- Set a strong, unique `JWT_SECRET`.
- Reminders currently rely on the app being open (in-app "due" highlighting). Wiring up
  real push notifications would need a service worker + push subscription endpoint.
