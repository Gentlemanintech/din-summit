# DIN Summit

The public website for the Decarbonizing Infrastructure in Nigeria (DIN) Summit, and the **DIN Console** the team uses to run it.

| Part               | What it is                                                              | Local address         |
| ------------------ | ----------------------------------------------------------------------- | --------------------- |
| `apps/web`         | Public site (Next.js)                                                   | http://127.0.0.1:3000 |
| `apps/admin`       | DIN Console: content, approvals, participants, check-in (Next.js)       | http://127.0.0.1:3334 |
| `packages/content` | The content model, built-in default copy, editor definitions and checks |                       |
| `packages/db`      | Postgres schema (Drizzle), content store, email, registration engine    |                       |

Everything is stored in Postgres. Node 24 is required.

## Run it

```
npm install
npm run db:up        # Postgres in Docker on 127.0.0.1:5433
npm run db:migrate
npm run dev          # the site
npm run dev:admin    # the console
```

Settings: copy `apps/web/.env.example` and `apps/admin/.env.example` to `.env.local` in each app. See [docs/console-setup.md](docs/console-setup.md) for sign-in, roles, email and the scheduled jobs.

## Checks

```
npm run check        # lint, typecheck and tests for both apps
npm test --workspace=@din/content
npm run build && npm run build:admin
```

## What the team can do in the console

- Edit every page and list (summits, resources, gallery, partners, people) with a live preview; changes go through approval before they're live, with version history and restore.
- Homepage options within a fixed layout: up to five hero slides, a highlights strip, a video, the photo strip and the resources band, each with show-from/until dates.
- Summit registration: request or instant-register mode, places and waiting list, editable emails, personal confirm links, entry passes with QR codes, phone check-in and CSV downloads.
- Readiness check results, messages, team accounts and an activity log.
