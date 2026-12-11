# Architecture

## Stack

| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js 16.4 (App Router, Turbopack) | Cache Components + Partial Prefetching on |
| Language | TypeScript, `strict` | |
| Styling | Tailwind CSS 4 (CSS-first `@theme`) | tokens in `src/app/globals.css` |
| UI primitives | shadcn/ui (Radix base), restyled | `src/components/ui` |
| Motion | Motion 14 (`motion/react` — the renamed Framer Motion package) | `LazyMotion` + `domAnimation`, `m.*` only |
| Icons | lucide-react | brand glyphs drawn in `social-icons.tsx` |
| Database | PostgreSQL via Prisma ORM 7 + `@prisma/adapter-pg` | provider-agnostic |
| Forms | React Hook Form + Zod 4 | shared client/server schemas |
| Auth | Custom DB sessions + Argon2id | sessions, roles, module authorization |

## Directory layout

```
prisma/                  schema, migrations, seed
scripts/                 placeholder artwork generator
public/placeholders/     generated abstract SVG art (replaceable)
src/
  app/
    (site)/              public website (shared header/footer/intro/template)
    admin/               administration (own layout, sidebar)
    layout.tsx           root: fonts, metadata, motion provider, intro boot script
    sitemap.ts robots.ts opengraph-image.tsx
  components/
    ui/                  shadcn primitives (button, sheet, input, select, …)
    layout/              header, mobile drawer, footer, logo
    home/                homepage sections
    shared/              reusable public components (event row, timetable, page hero…)
    motion/              motion provider + reveal/stagger/parallax primitives
    loader/              Bible intro
    admin/               admin chrome
    config/                navigation, admin modules, admin labels, media library
  content/site.ts        ALL non-database copy and placeholders
  schemas/               Zod schemas (public forms + admin modules)
  server/
    db/client.ts         the only place Prisma is instantiated
    auth/                password hashing, sessions, DAL, module authorization
    queries/             cached public reads + role-guarded admin reads
    actions/             public form actions + admin Server Actions
    services/            business rules that need a transaction (registration)
    csv.ts               CSV encoding and formula-injection escaping
    cache-tags.ts        tags shared by readers and mutations
  lib/                   pure helpers (dates, search params, form state, cn)
  generated/prisma/      generated client (git-ignored)
```

Rules of thumb:

- **Server Components by default.** Client components are only the header,
  mobile nav, carousel, intro, motion wrappers, page template and admin
  sidebar.
- **Pages don't talk to Prisma.** Pages call `server/queries/*` (reads) and
  `server/actions/*` (mutations). Business rules that need a transaction live
  in `server/services/*`. Every server module imports `server-only`.
- **Copy lives in one place.** `src/content/site.ts` for static copy;
  the database for anything the SRS says admins manage.

## Data fetching and caching

Cache Components is on, so every read is either cached or explicitly dynamic:

- Public reads use `"use cache"` + `cacheLife` + `cacheTag`
  (`events`, `carousel-slides`, `announcements`, `branches`). Pages prerender
  to static HTML and refresh on the `cacheLife` schedule:
  slides and banner every minute, events and branches hourly.
- Admin reads are request-time and role-guarded. Admin mutations call
  `updateTag(tag)` so edits appear immediately; Route Handlers (CSV exports)
  use `revalidateTag` when they write.
- Anything reading the clock does it **inside** a cache scope (for example
  `hasEnded` in `getEventBySlug`). Rendering code never calls `new Date()`.
- Admin dashboard counts are request-time (`connection()` + `<Suspense>`).

## Database provider portability

`DATABASE_URL` (runtime, may be pooled) and `DIRECT_URL` (migrations) are the
only provider-specific values. The `PrismaPg` driver adapter speaks plain
Postgres, so switching between local Docker, **Neon** and **Supabase** is an
environment change, not a code change. Avoid provider-specific features
(Supabase Auth/RLS, Neon branching APIs) in application code.

## Authentication and authorization

**Choice: first-party session auth on our own `users`/`sessions` tables, with
Argon2id password hashing.**

Why:

- The SRS needs administrator-only email and password login with roles
  (Table 1). There are no visitor accounts, no OAuth, and no magic links.
- Auth.js v5 is still in beta. Better Auth would impose its own user, account
  and session tables that diverge from SRS Table 1.
- A small, auditable module (about 200 lines) that follows the documented Lucia
  pattern keeps full control and adds no dependencies beyond
  `@node-rs/argon2`, which is already installed.

How it works:

1. Login (Server Action) validates input, applies a Postgres rate limit
   (per IP and per email), and verifies the password with Argon2id.
2. It generates a 32-byte random token, stores `sha256(token)` as
   `sessions.id`, and sets an httpOnly, Secure, SameSite=Lax cookie with a
   sliding 7-day expiry.
3. `src/proxy.ts` does an *optimistic* cookie-presence redirect for `/admin/*`.
   This is UX only.
4. A Data Access Layer (`server/auth/dal.ts`, `requireSession()` /
   `requireRole()`) is called by **every** admin page, query and Server Action.
   That is the real enforcement. Hidden buttons are never relied on. Module
   pages call `authorizeAdminModule()` and render `AccessDenied` when the role
   is insufficient; queries and actions call `requireAdminModule()`, which
   throws.
5. Roles: SUPER_ADMIN ⊃ ADMIN ⊃ EDITOR. EDITOR cannot read registrations,
   messages or subscribers (NFR-22).
6. Administrators created by a SUPER_ADMIN start with
   `must_change_password`; a successful password change clears it and revokes
   the other sessions.

## Security baseline

- Input: Zod schemas shared by client and server; the server always
  re-validates.
- SQL injection: Prisma parameterised queries only, with no raw SQL built from
  input.
- XSS: React escaping. JSON-LD is serialised with `<` escaped. No
  `dangerouslySetInnerHTML` with user data.
- Rate limiting: `rate_limit_buckets` table (fixed window), which works across
  serverless instances without Redis.
- Errors: route `error.tsx` shows a generic message and digest; details are
  only logged server-side.
- Secrets: env vars only; `.env*` is git-ignored except `.env.example`.

## Motion architecture

- `MotionProvider` (root) loads `domAnimation` lazily and sets
  `reducedMotion="user"`.
- The carousel uses CSS animations: the progress bar's `animationend` is the
  slideshow clock, so pausing is exact and costs no JS timers.
- The page template animates client-side navigations only. The first paint is
  never hidden, which protects LCP.
- Bible intro gating is described in `DESIGN_SYSTEM.md` → Motion.
