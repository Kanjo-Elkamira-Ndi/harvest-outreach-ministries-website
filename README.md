# Harvest Outreach Ministries International — website

Official website and administration for Harvest Outreach Ministries
(Yaoundé, Cameroon). Built from the SRS in `docs/NEW HOMI SRS.docx`.

## Quick start

Requirements: Node 20.9+ (developed on Node 24), Docker (for local Postgres).

```bash
cp .env.example .env        # then set SEED_ADMIN_PASSWORD (12+ chars)
npm install                 # also generates the Prisma client
npm run db:up               # Postgres 16 on localhost:5433
npm run db:migrate          # apply migrations
npm run db:seed             # SRS data + clearly-marked demo data
npm run dev                 # http://localhost:3000
```

The Bible intro plays on your first homepage visit. To see it again, run
`localStorage.removeItem("homi:intro-seen")` in the browser console.

## Scripts

| Script | Purpose |
|---|---|
| `dev` / `build` / `start` | Next.js |
| `lint` / `typecheck` | ESLint / route typegen + `tsc` |
| `db:up` | start local Postgres (Docker Compose) |
| `db:migrate` / `db:deploy` | Prisma migrations (dev / production) |
| `db:seed` / `db:reset` / `db:studio` | seed, reset, browse |
| `placeholders` | regenerate abstract placeholder art |

## Environment variables

| Name | Required | Description |
|---|---|---|
| `DATABASE_URL` | yes | Postgres connection used by the app (pooled URL on Neon/Supabase) |
| `DIRECT_URL` | for migrations on Neon/Supabase | Direct (non-pooled) URL used by Prisma Migrate |
| `NEXT_PUBLIC_SITE_URL` | yes in production | Canonical URL for metadata and sitemap |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` / `SEED_ADMIN_NAME` | seed only | Initial super-administrator |

## Documentation

- `docs/REQUIREMENTS.md`: SRS checklist and ambiguities
- `docs/ARCHITECTURE.md`: structure, caching, auth decision, security
- `docs/DATABASE.md`: schema, relationships, deviations from the SRS
- `docs/DESIGN_SYSTEM.md`: tokens, typography, components, motion
- `docs/IMPLEMENTATION_PLAN.md`: phases and open decisions
- `docs/CONTENT_REQUIREMENTS.md`: what the media team needs to supply

## Status

Phase 1 is complete: foundation, design system, homepage, public page
structure, and the admin shell. The admin area is development-only until
authentication ships in Phase 2. See `docs/IMPLEMENTATION_PLAN.md`.
