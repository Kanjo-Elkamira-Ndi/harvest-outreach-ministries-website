# Requirements analysis

> **Content guide (Dec 2026) supersedes parts of the SRS.** On 02 December 2026
> the ministry supplied "Harvest Tribe Global — Official Website Content Guide"
> v1.0 (repo root, git-ignored). Where it differs from SRS v1.1, the guide wins:
>
> | SRS v1.1 | Content guide v1.0 (implemented) |
> |---|---|
> | FR-01 official name "Harvest Outreach Ministries Yaoundé" | **Harvest Tribe Global**, headquartered in the USA |
> | FR-63 – FR-65 Harvest Tribe Global = "coming soon" USA branch | It *is* the ministry. "Coming soon" must not be used. The USA branch record became the headquarters. `/harvest-tribe-global` redirects to `/about`. |
> | FR-33 – FR-35 School of Ministry page; FR-04 "in session" banner | No standalone page. Sessions are announced through Events when dated. `/school-of-ministry` redirects to `/ministries#school-of-ministry`. The undated record is unpublished, and the banner now announces The Gathering of Kingdom Lions. |
> | FR-61 "Apostle (name TBC)" and "Rev. Ethel Wesley" | **Apostle Westley Munyah** (Founder), **Pastor Ethel Wesley** (ministry leadership and support), plus **Pastor Dr. Carine** (Lead Pastor) |
> | FR-10 "Gathering of Kingdom Lions & Ministers Conference" | **The Gathering of Kingdom Lions**, theme "The New Priesthood" (FR, EN), 22–31 Dec 2026 |
> | §3.8.1 "Land of Grace and Mercy (Essono City, Damas)", HoT location TBC | **Hand of God – Land of Grace and Mercy, Damas** (est. 2020). **House of Transformation, Mendong** (est. 2026), Derrière le Camp Mendong, Carrefour du Chef |
> | §5.2 navigation | Adds **Charity**, **Testimonies** and **Media (YouTube)** pages. Header groups About Us / Ministries / Testimonies. |
>
> Service times, registration (FR-15 – FR-26), the carousel (FR-44 – FR-54) and
> all non-functional requirements are unchanged.

Source of truth: `docs/NEW HOMI SRS.docx` (SRS v1.1, November 2026). This file
turns it into a checklist and records every ambiguity. Status key:
✅ done · 🟡 partial / shell · ⬜ not started.

## Public pages (SRS §5.2, §5.3)

| Page | Route | Key requirements | Status |
|---|---|---|---|
| Home | `/` | FR-01–07, FR-44–54, FR-57 | ✅ |
| About Us | `/about` | FR-27–30, FR-61–62 | 🟡 structure; awaiting content |
| Ministries | `/ministries` | FR-31–32 | 🟡 structure; awaiting content |
| School of Ministry | `/school-of-ministry` | FR-33–35 | 🟡 structure; awaiting content |
| Our Branches | `/branches` | FR-55–60 | ✅ (addresses/phones pending) |
| Events | `/events` | FR-08–13 | ✅ |
| Event details | `/events/[slug]` | FR-12 | ✅ |
| Registration | `/register` | FR-15–25 | ✅ |
| Harvest Tribe Global | `/harvest-tribe-global` | FR-63–66 | 🟡 notify-me form still to add |
| Contact Us | `/contact` | FR-36–43 | ✅ |

## Functional requirements checklist

| ID | Requirement (abridged) | Status / where |
|---|---|---|
| FR-01 | Display official name "Harvest Outreach Ministries Yaoundé" | ✅ homepage h1, welcome heading |
| FR-02/44 | Full-width carousel directly below header | ✅ `components/home/hero-carousel.tsx` |
| FR-03 | CTA per slide; slide 1 → events & registration | ✅ seed slide 1 → `/register` |
| FR-04/05 | Announcement banner with SoM text + link | ✅ `announcement-banner.tsx` (DB-driven) |
| FR-06 | Featured upcoming events | ✅ `featured-conference.tsx`, `upcoming-events.tsx` |
| FR-07 | Nav to all sections incl. Our Branches | ✅ `config/navigation.ts` |
| FR-08/09 | Event cards: title, date, time, description, image, register | ✅ `shared/event-row.tsx` |
| FR-10 | December 2026 conference featured | ✅ seed + homepage feature |
| FR-11 | Register / Book Seat per event | ✅ links to `/register?event=` |
| FR-12 | Event detail view | ✅ |
| FR-13 | Ended events hidden from upcoming | ✅ `upcomingWhere()` in `server/queries/events.ts` |
| FR-14 | Admin create/update/publish/remove events | ✅ `/admin/events` |
| FR-15–25 | Registration form, validation, reference, confirmation, duplicate-click protection | ✅ `/register` + `server/services/registration.ts` |
| FR-26 | Admin view/manage registrations | ✅ `/admin/registrations` (search, filters, cancel, notes, CSV) |
| FR-27–30 | About Us | 🟡 awaiting content |
| FR-31–35 | Ministries and School of Ministry | 🟡 awaiting content |
| FR-36–39 | Contact section, branch locations, service times, social links | ✅ |
| FR-40–43 | Contact form | ✅ `/contact` + `server/actions/public/contact.ts` |
| FR-45/46 | ≥5 slides; image, headline, text, one CTA | ✅ |
| FR-47 | Auto-advance 5–8 s; pause on hover/focus/touch | ✅ 7 s |
| FR-48 | Pause/play, prev/next, dots | ✅ |
| FR-49 | Swipe; arrow keys | ✅ |
| FR-50 | Separate mobile/desktop images | ✅ `<picture>` art direction |
| FR-51 | Admin add/edit/reorder/activate/schedule slides | ✅ `/admin/slides` |
| FR-52 | Event-linked slides removed after event ends | ✅ `getActiveSlides()` |
| FR-53 | Static first slide when single slide / no JS | ✅ |
| FR-54 | No auto-advance with reduced motion | ✅ |
| FR-55–57 | Branches page; branch fields; homepage summary | ✅ |
| FR-58 | Service times admin-editable | ✅ `/admin/branches/[id]/services` |
| FR-59 | Get Directions link | ✅ (search links until pins supplied) |
| FR-60 | Group branches by country | ✅ `groupByCountry()` |
| FR-61/62 | Founders with photos, titles, bios; based in Maryland | 🟡 awaiting content |
| FR-63 | Harvest Tribe Global Coming Soon | ✅ |
| FR-64 | Notify-me sign-up | 🟡 admin list and CSV export ✅; public form still to add |
| FR-65 | Admin switches HTG to Active | ✅ branch status in `/admin/branches` |
| FR-66 | Time-zone labels for USA services | ✅ `timeZoneLabel()` |

## Non-functional requirements

| ID | Summary | Approach |
|---|---|---|
| NFR-01–04 | Performance, LCP ≤ 2.5 s | Static prerender + `use cache`; only slide 1 image eager; fonts self-hosted via `next/font`; LazyMotion (domAnimation) |
| NFR-05 | Concurrent users | Stateless server, pooled Postgres |
| NFR-06–10 | Usability | Consistent tokens, clear CTAs, inline form confirmations and errors, loading/empty states |
| NFR-11–15, 33 | Responsive, sticky header, off-canvas drawer, touch targets ≥ 44 px | ✅ |
| NFR-34 | Lazy slide images | ✅ |
| NFR-35 | Accessible carousel | ✅ roles, labels, live region, pause |
| NFR-16–22 | Security | HTTPS at host; Argon2id; hashed session tokens; server-side RBAC; Zod validation; Prisma parameterised queries; React escaping; Postgres rate limiting; CSV formula-injection escaping |
| NFR-23–27 | WCAG 2.2 AA | Contrast-checked tokens, focus rings, labels, reduced motion, skip link |
| NFR-28–32 | Reliability, backups, modularity | Managed Postgres backups (Neon/Supabase), Prisma migrations, module boundaries |

## Database entities

From SRS §6: Users, Events, Registrations, Announcements, Contact Messages,
Branches, Services, Carousel Slides. Added: Session, RegistrationCounter,
NotifySubscriber, RateLimitBucket. See `docs/DATABASE.md`.

## Integrations

- Instagram and Facebook (links only; confirmed URLs).
- Map links (Google Maps search URLs today; pins when supplied).
- Optional (SRS §8.1): confirmation email, WhatsApp links. Needs decisions.

## Ambiguities and decisions taken (please confirm)

1. **Name.** The brief says "Harvest Outreach Ministries *International*"; FR-01 says
   "*Yaoundé*". Brand/header/metadata use International; the official local
   name is the homepage h1 and welcome heading. Both live in `src/content/site.ts`.
2. **December conference structure.** FR-10 names one programme; FR-18 lists
   "Ministers Conference", "The Gathering of Kingdom Lions" and "All Night
   Services" separately. Modelled as one parent event with three registrable
   sub-programmes. The third was later supplied as **Cross over night service**
   (6:00 PM – 1:00 AM), renamed from its original slug.
3. **School of Ministry dates** are not given. Seeded as ongoing (no end date)
   with a demo start date.
4. **Conference times, venue, speakers** not given; shown as placeholders.
5. **Duplicate registrations.** Proposed: one registration per email per
   programme; re-submitting returns the existing reference.
6. **Reference prefix** `HTG-YYYY-NNNN` (Harvest Tribe Global), applied in the
   public registration confirmation and the admin views.
7. **Roles.** SUPER_ADMIN (everything + accounts), ADMIN (all content + personal
   data), EDITOR (public content only, no personal data — NFR-22).
8. **Harvest Tribe Global in navigation.** The SRS nav list omits it; it is
   under the "Our Branches" dropdown and in the footer.
9. **Homepage sections beyond SRS §5.3** (conference feature, School of
   Ministry, Harvest Tribe Global, scripture, social) were added; all draw on
   SRS facts only.
10. **Featured scripture.** Matthew 9:37–38 (KJV) is a placeholder.
11. **Bible intro** plays on a visitor's first homepage landing only.
12. **Image uploads for admins** (FR-51 "without technical help") require a
    storage provider — see decisions in `IMPLEMENTATION_PLAN.md`.
13. **Language.** English only; French is a listed future enhancement.
