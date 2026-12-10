# Implementation plan

Each phase leaves the app runnable. A feature counts as done only when its
frontend, backend and database are integrated. Deployment requires explicit
authorization.

## Phase 0: analysis and architecture ✅

- SRS read; requirements checklist and ambiguities (`REQUIREMENTS.md`).
- Architecture, database design and design system documented.

## Phase 1: foundation and homepage ✅ (this delivery)

- Next.js 16 scaffold, strict TypeScript, Tailwind 4 tokens, shadcn primitives.
- Prisma schema for all entities, initial migration, idempotent seed.
- Header (sticky, dropdown, active states), mobile drawer, footer.
- Bible intro, route transitions, motion primitives.
- Homepage: carousel, announcement, welcome and Founders, featured
  conference, upcoming events, School of Ministry, branch timetable,
  Harvest Tribe Global, scripture, social/contact.
- Inner page structures. Events, event detail and branches use live data.
- SEO: metadata per page, Open Graph image, JSON-LD (Church, Event),
  sitemap, robots.
- Admin shell: sidebar, dashboard counts, module placeholders
  (development only).

## Phase 2: authentication and authorization

- `server/auth/*`: password hashing, session create/validate/rotate/revoke,
  `verifySession()`, `requireRole()`.
- `/admin/login` (RHF + Zod), logout, `src/proxy.ts` optimistic redirect.
- Postgres rate limiter (`server/rate-limit.ts`) applied to login.
- Remove the dev-only gate; protect every admin route, query and action.
- Tests: unauthorized access denied (TC-09), role matrix.

## Phase 3: public forms

- Registration: event dropdown (FR-18), Zod schema, Server Action,
  idempotency key, transactional reference number, confirmation view
  (FR-15 – FR-25, TC-04/05/06).
- Contact form → `contact_messages` (FR-40 – FR-43, TC-07), with the content
  guide's fields: optional phone, a reason (General Enquiry, Prayer Request,
  Branch Information, Events, Charity, Testimony, Other) and a privacy
  acknowledgement. Prayer requests are confidential and visible to ADMIN and
  above only.
- Testimony submission (guide §7.2): name or anonymous, private contact,
  title, story, optional media link, and separate consents for contact,
  publishing the story, the name and the image. Submissions go to an admin
  review queue; nothing publishes automatically.
- Harvest Tribe Global notify-me (FR-64).
- Shared rate limiting plus a honeypot field on all public forms.
- Optional: confirmation email (needs a provider — decision D3).

## Content guide (December 2026) ✅

The official copy was applied across all pages, with new Charity, Testimonies
and Media pages, the headquarters, the Gathering 2.0 and the history timeline.
See `REQUIREMENTS.md` → content guide changes.

## Phase 4: administration modules

Each module gets a list with search and filters, create/edit forms,
confirmation dialogs, toasts, and empty, loading and error states. Each
mutation calls `updateTag` so the public site refreshes immediately.

- Events (publish/unpublish/complete; programmes) — FR-14, TC-10.
- Registrations (view, search, filter by programme, cancel, CSV export) — FR-26.
- Announcements (banner toggle, schedule).
- Carousel slides (drag reorder, activate, schedule, link to event,
  desktop/mobile images) — FR-51.
- Branches & services (incl. Harvest Tribe Global status switch) — FR-58, FR-65.
- Contact messages (read/archive), testimony review and publishing (with
  consent records), charity updates, featured YouTube videos, administrator
  accounts.
- Image uploads — needs storage provider (decision D2).

## Phase 5: content, quality and hardening

- Swap in media-team content (`CONTENT_REQUIREMENTS.md`).
- Tests: Vitest for validation and reference generation; Playwright for TC-01 –
  TC-14 across mobile and desktop viewports.
- Accessibility audit (axe and manual keyboard/screen-reader checks),
  Lighthouse performance budget (LCP ≤ 2.5s on mobile), security review.

## Phase 6: deployment (requires authorization)

- Vercel (or equivalent) + Neon or Supabase; `prisma migrate deploy` in CI.
- Domain, HTTPS, environment secrets, backups, error monitoring.

## Decisions awaiting approval

| # | Decision | Recommendation |
|---|---|---|
| D1 | Database host | **Neon** (serverless Postgres, branching for previews). Supabase is equally supported if you also want its Storage. |
| D2 | Image storage for admin uploads | Supabase Storage if D1 = Supabase; otherwise **Vercel Blob**. |
| D3 | Registration confirmation email | **Resend** (simple API, free tier) — optional per SRS §8.1. |
| D4 | Roles | SUPER_ADMIN / ADMIN / EDITOR as described in `ARCHITECTURE.md`. |
| D5 | Duplicate registrations | One per email per programme; resubmission returns existing reference. |
| D6 | Conference model | Parent event + three registrable programmes. |
| D7 | Public name | Brand "International", official local name "Yaoundé" on homepage. |
