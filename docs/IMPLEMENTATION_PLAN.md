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

## Phase 2: authentication and authorization ✅

- `server/auth/*`: password hashing, session create/validate/rotate/revoke,
  `getSession()`, `requireRole()` and module-level guards.
- `/admin/login` (RHF + Zod), logout, `src/proxy.ts` optimistic redirect.
- Postgres rate limiter (`server/rate-limit.ts`) applied to login.
- Every admin route, query and action is protected; unauthorized roles render
  an explanation instead of the module.
- Administrator accounts: create, edit role/status, deactivate and reset
  password. New accounts start with `must_change_password`.

## Phase 3: public forms 🟡

- Registration: event dropdown (FR-18), Zod schema, Server Action,
  idempotency key, transactional reference number (`HTG-YYYY-NNNN`), inline
  confirmation view (FR-15 – FR-25, TC-04/05/06). Parent conference events
  cannot be selected directly; capacity and deadline are enforced.
- Contact form → `contact_messages` (FR-40 – FR-43, TC-07), with the content
  guide's fields: optional phone, a reason (General Enquiry, Prayer Request,
  Branch Information, Events, Charity, Testimony, Other) and a privacy
  acknowledgement.
- Shared rate limiting plus a honeypot field on the public forms.
- Remaining: Harvest Tribe Global notify-me form (FR-64), the dedicated
  testimony review/publishing flow, and the optional confirmation email
  (needs a provider — decision D3).

## Content guide (December 2026) ✅

The official copy was applied across all pages, with new Charity, Testimonies
and Media pages, the headquarters, The Gathering of Kingdom Lions and the
history timeline.
See `REQUIREMENTS.md` → content guide changes.

## Phase 4: administration modules 🟡

Each module has a list with filters or search where useful, create/edit forms,
confirmation dialogs, validation errors, and empty, loading and error states.
Every mutation re-checks the role and calls `updateTag` so the public site
refreshes immediately.

- Events (publish/unpublish/complete; programmes; capacity and deadline) — FR-14, TC-10. ✅
- Registrations (search, filter by programme/status, detail, cancel, notes, CSV export) — FR-26. ✅
- Announcements (banner toggle, schedule, activate/deactivate). ✅
- Carousel slides (activate, schedule, link to event, desktop/mobile images,
  move up/down) — FR-51. ✅
- Branches & services (branch fields, launch status, weekly service
  create/edit/remove/reorder) — FR-58, FR-65. ✅
- Contact messages (read, archive, restore, delete, private notes). ✅
- Launch sign-ups (list and CSV export). ✅
- Administrator accounts (create, edit, deactivate, password reset). ✅
- Remaining: testimony publishing (with consent records), charity updates,
  featured YouTube videos, drag-and-drop slide ordering, and image uploads.
  Image URLs can already be set to the approved `/media` library or a full
  HTTPS URL.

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
