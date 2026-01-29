# Pageant Management, Judging, Voting & Live Results Platform

Features:
- District and candidate management
- Judge scoring and analytics
- Public voting with anti-spam
- Live projector results using SSE
- PDF score sheet generation

Quick start:
1. Copy `.env.example` to `.env` and set `DATABASE_URL` & `NEXTAUTH_SECRET`.
2. Install dependencies: `npm install`.
3. Run Prisma migrations: `npm run prisma:migrate` and `npm run prisma:generate`.
4. Seed data: `npm run seed` (requires `ts-node`).
5. Start dev server: `npm run dev`.

See `/prisma/schema.prisma` for the database schema and `/app` for the Next.js App Router layout.

---

## Setup

1. Install dependencies: `npm install`
2. Create `.env` from `.env.example` and set `DATABASE_URL`, `NEXTAUTH_SECRET` and `NEXTAUTH_URL`.
3. Run Prisma migrate and generate client:
   - `npm run prisma:migrate`
   - `npm run prisma:generate`
4. Seed database: `npm run seed`
5. Run dev server: `npm run dev`

## Notes
- For production use a managed Postgres and Redis for rate limiting and pub/sub. The project now includes Redis-based pub/sub and basic per-IP per-award daily rate limiting for public votes.
- The SSE server is implemented at `/api/live/sse` and uses Redis subscriptions so live updates work across multiple server instances.

### Live projector
Open `/live/projector` on a projector display. The page listens to `/api/live/sse` and will update with live aggregates on judge scores and public votes.

### Email / OTP delivery
This project supports sending OTP emails via SendGrid. Configure the following environment variables in production:
- `SENDGRID_API_KEY` — your SendGrid API key
- `MAIL_FROM` — the sender address (e.g., no-reply@yourdomain.com)

The OTP endpoint is `/api/public/request-otp` and will send a 6-digit code (10 minute expiry). For demo/testing the code is also printed to server logs if the mailer fails.

### Client OTP flow
- The public voting page includes an on-screen flow to request an OTP and verify it. The client stores the returned `publicUserId` in localStorage and uses it for authenticated voting.
- Device fingerprinting is generated in the browser (`lib/fingerprint.ts`) and sent with votes to help detect duplicate devices.
- Endpoints used: `/api/public/request-otp`, `/api/public/verify-otp`, `/api/public/vote`.

### Rate limiting
Public votes are rate limited to one vote per award per IP per day. This uses the Redis key `vote:limit:<awardId>:<ipHash>:<YYYY-MM-DD>`.

### Ranking & Tie-break
Use `/api/admin/rank?awardId=` to compute deterministic ranking with tie-break rules described in `lib/leaderboard.ts`.

### Docker (local)
A `Dockerfile` and `docker-compose.yml` are included to run the app locally with Postgres and Redis.

Quick start:

1. Build and start services:
   - `docker compose up --build`
2. Services:
   - App: http://localhost:3000
   - Postgres: port 5432 (container name `db`)
   - Redis: port 6379 (container name `redis`)

The compose file seeds the database on first run (`SEED_DB=true`). You may change environment variables directly in `docker-compose.yml` or provide an external `.env` file.

- The demo NextAuth Credentials provider allows logging in by email (create users via seed or DB).

