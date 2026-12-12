# Database

PostgreSQL via Prisma 7 (`prisma/schema.prisma`). Table and column names are
snake_case (`@@map`/`@map`) to match the SRS; Prisma models are PascalCase.

## Entities

| Model / table | SRS | Purpose |
|---|---|---|
| `User` / `users` | Table 1 | Administrators. `role`: SUPER_ADMIN, ADMIN, EDITOR. `password_hash` is Argon2id. |
| `Session` / `sessions` | — | Server-side sessions; `id` = SHA-256 of cookie token. |
| `Event` / `events` | Table 2 | Events and registrable programmes. Self-relation `parent_id` (conference → sub-programmes). |
| `Registration` / `registrations` | Table 3 | One per participant per programme. |
| `RegistrationCounter` / `registration_counters` | — | Per-year sequence for `HTG-YYYY-NNNN`. |
| `Announcement` / `announcements` | Table 4 | `show_as_banner` drives the homepage banner. |
| `ContactMessage` / `contact_messages` | Table 5 | Status NEW / READ / ARCHIVED. |
| `Branch` / `branches` | Table 6 | Grouped by `country_code`; status ACTIVE / COMING_SOON / INACTIVE. |
| `Service` / `services` | Table 7 | Belongs to a branch; MIDWEEK / SUNDAY / OTHER. |
| `CarouselSlide` / `carousel_slides` | Table 8 | Optional `event_id` for auto-expiry (FR-52). |
| `NotifySubscriber` / `notify_subscribers` | FR-64 | Harvest Tribe Global sign-ups (email or WhatsApp). |
| `RateLimitBucket` / `rate_limit_buckets` | NFR-19 | Fixed-window limits for public forms and login. |

## Relationships

- Event 1—n Registration (`onDelete: Restrict`, so an event with registrations
  cannot be deleted by accident; it is unpublished or completed instead).
- Event 1—n Event (programmes), Event 1—n CarouselSlide.
- Branch 1—n Service (cascade), Branch 1—n NotifySubscriber.
- User 1—n Session (cascade), User 1—n Event/Announcement (`created_by`,
  set null).

## Constraints and indexes

- Unique: `users.email`, `events.slug`, `branches.slug`,
  `registrations.reference_number`, `registrations.idempotency_key`,
  `(event_id, email)` on registrations, and `(branch_id, email)` /
  `(branch_id, whatsapp)` on subscribers.
- Indexes follow the public query shapes: `(status, end_date)` and
  `(status, start_date)` on events, `(status, display_order)` on slides,
  `(country_code, status, display_order)` on branches.

## Deviations from the SRS tables (deliberate)

| SRS | Here | Why |
|---|---|---|
| `event_name` | `title` + `slug` + `summary` | URLs and card copy need them |
| Event `end_date` required | nullable | ongoing School of Ministry |
| — | `kind`, `is_featured`, `registration_open`, `parent_id`, `venue`, `image_alt` | FR-10, FR-18, accessibility |
| Services `start_time TIME` | `VARCHAR(5)` "HH:MM" | Prisma maps TIME to a JS Date pinned to 1970-01-01 with timezone pitfalls. Wall-clock strings in the branch's own zone are simpler and unambiguous; Zod will enforce the format. |
| Branches `country` | `country_code CHAR(2)` + `timezone` | ISO grouping (FR-60), zone labels (FR-66) |
| — | `address`, `city`, `contact_email`, `description`, `image_url`, `expected_launch`, `display_order` | FR-56, FR-64 |
| Carousel — | `eyebrow`, `image_alt`, `event_id`, `image_position` | context line, accessibility, FR-52, focal point for phone crops |

## Reference numbers

Inside one transaction:
`upsert registration_counters (year) … last_value = last_value + 1 RETURNING`
locks the row, so concurrent registrations get distinct, gap-free numbers.
They are formatted as `HTG-2026-0001` (`HTG` = Harvest Tribe Global), and the
client idempotency key makes retries return the same row.

## Workflow

```bash
npm run db:up        # local Postgres (Docker, port 5433)
npm run db:migrate   # create/apply migrations in development
npm run db:seed      # idempotent seed (SRS data + clearly-marked demo data)
npm run db:studio    # browse data
npm run db:deploy    # apply migrations in production (CI)
```

Neon/Supabase: set `DATABASE_URL` to the pooled URL and `DIRECT_URL` to the
direct URL, then run `npm run db:deploy`. Backups (NFR-30) come from the
provider's point-in-time recovery.

## Content-guide fields (migration `content_guide_fields`)

- `events.title_fr`, `theme`, `theme_fr`, `speakers`: the guide's event
  template (§5.4) and bilingual titles.
- `branches.is_headquarters`, `tagline`, `established_year`: the USA
  headquarters, branch taglines and the dated history.

## Forms and admin fields (migration `cms_forms`)

- `events.capacity`, `registration_closes_at`: optional seat limit and
  deadline. Capacity is checked inside the registration transaction, and the
  deadline is evaluated in the church timezone.
- `registrations.cancelled_at`, `cancelled_by_id`, `notes`: administrator
  cancellation with an audit trail and private staff notes.
- `contact_messages.phone`, `reason`, `privacy_accepted_at`, `notes`,
  `read_at`, `archived_at`: the content guide's contact fields, the privacy
  acknowledgement timestamp, and the admin read/archive workflow.
- `users.must_change_password`: set when an administrator creates an account or
  resets a password; cleared by the account's own password change.

## Content updates without the admin

Before the admin modules shipped, official content arrived as small, idempotent
data scripts. `prisma/media.ts` maps the media team's photographs to
events and slides; `applyMedia()` runs at the end of the seed and from
`npx tsx prisma/media-2026-11.ts` for existing databases. It only replaces
images still pointing at `/placeholders/`, so admin edits are never overwritten.

`prisma/content.ts` (`applyContentGuide()`) holds the December 2026 content
guide: branches, The Gathering of Kingdom Lions, the banner and slides. It runs last in the
seed, and from `npx tsx prisma/content-2026-12.ts` for existing databases.
Unlike the media script it **overwrites** those rows, because it is official
copy. Stop running it once administrators edit that content in the admin.

The Prisma driver follows `DATABASE_URL` (`src/server/db/adapter.ts`): a
`*.neon.tech` host uses the Neon serverless driver, and anything else uses
node-postgres. So the local Docker database works without touching Neon.

## Seed data

`prisma/seed.ts` writes SRS facts verbatim (branches, service times,
conference dates, banner text, the five default slides). Anything else is
prefixed `[Demo]` or wrapped in `[ … to be confirmed ]`, and the UI renders
those values with a dashed outline. The seed super-admin comes from
`SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`.
