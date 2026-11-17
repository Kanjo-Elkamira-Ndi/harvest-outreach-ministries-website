@AGENTS.md

# Project guide — Harvest Outreach Ministries website

Read `docs/REQUIREMENTS.md`, `docs/ARCHITECTURE.md` and `docs/DESIGN_SYSTEM.md`
before changing behaviour or UI. The SRS (`docs/NEW HOMI SRS.docx`) is the
source of truth.

## Non-negotiables

- Never invent church facts (names, history, times, addresses, testimonials,
  statistics). Use `[ … to be confirmed ]` placeholders; `<Pending>` renders them.
- Static copy lives in `src/content/site.ts`; admin-managed content lives in the DB.
- Only the Instagram and Facebook accounts in `site.ts` exist. Don't add others.
- Server Components by default; `"use client"` only for interactivity.
- Pages never import Prisma directly: reads go through `src/server/queries/*`
  (`"use cache"` + `cacheLife` + `cacheTag`), mutations through server actions
  that re-validate with Zod and check roles server-side.
- Cache Components is on: never call `new Date()`/`Date.now()` during render
  outside a `"use cache"` scope; wrap request-time reads in `<Suspense>`.
- Motion: use `m.*` from `motion/react` (LazyMotion strict). Respect reduced motion.
- Colour: `gold` only on dark grounds; gold text on light uses `gold-deep`.
- Don't deploy without explicit authorization.

## Commands

`npm run dev` · `npm run typecheck` · `npm run lint` · `npm run build` ·
`npm run db:migrate` · `npm run db:seed`

## Updating docs

Update the relevant file in `docs/` whenever an architectural decision,
schema or design token changes.
