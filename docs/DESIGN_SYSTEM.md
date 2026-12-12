# Design system

Tokens live in `src/app/globals.css` (`@theme`). Change brand values there only.

## Concept

**The gilt fore-edge.** A Bible's gilded page edge, made of fine stacked gold
lines, is the single signature motif. It appears as the vertical edge on the
hero and page headers, the gold rule above scripture, the edge of framed
images, and the first thing visitors see in the Bible intro. Everything else
stays quiet: purple grounds, generous white space, serif headlines, and one
gold action per view.

Recurring secondary shape: the **round-headed arch** (page headers, placeholder
art), a church window rather than a generic rounded rectangle.

## Logo

The official logo (media team, December 2026) is a horizontal lockup: a gold
and white emblem with "HARVEST OUTREACH MINISTRIES INTERNATIONAL" and
"YAOUNDE - CAMEROON". Source: `public/media/founders/logo.jpg` (JPEG on black).
Run `node scripts/process-logo.mjs` to regenerate every asset after the source
changes.

| Asset | Use |
|---|---|
| `public/brand/logo-emblem.png` (512, transparent) | Header, mobile menu, admin sidebar (`<Logo>`): emblem plus typeset name |
| `public/brand/logo-full.png` (1131×224, transparent) | Footer and sign-in panel (`<BrandLockup>`), dark grounds, at least 180px wide |
| `public/brand/logo-emblem-128.png` | Bible intro (bypasses the image optimizer) |
| `src/app/icon.png`, `apple-icon.png`, `favicon.ico` | Browser and device icons |

Rules:

- Below 180px wide, use the emblem only. The wordmark becomes illegible.
- The lockup was designed for dark grounds. Prefer `kingdom` backgrounds.
- Don't recolour, outline or add effects. Leave clear space of at least a
  quarter of the emblem width.

## Colour

| Token | Hex | Use |
|---|---|---|
| `kingdom` | `#22103A` | Dark grounds, overlays, headings on light |
| `kingdom-900` | `#1A0C2D` | Footer |
| `royal` | `#4B1D72` | Primary buttons, links, active states |
| `royal-100` | `#EFE6F6` | Hover tints, icon wells |
| `gold` | `#D4AF37` | Gold CTA and accents **on dark grounds only** |
| `gold-deep` | `#8A6A12` | Gold-coloured text on light grounds (5:1 on white) |
| `champagne` | `#F7E7CE` | Quiet section tint (announcement, School of Ministry) |
| `champagne-50` | `#FCF6EC` | Scripture, row hover |
| `charcoal` | `#25212B` | Body text |
| `stone` | `#6B6474` | Secondary text (5.6:1 on white) |
| `hairline` | `#E7E1EC` | Borders, dividers |

Contrast: white on kingdom ≈ 17:1, gold on kingdom ≈ 8:1, charcoal on
champagne ≈ 13:1. **Never** put `gold` text on white; use `gold-deep`.

Section rhythm on the homepage alternates grounds deliberately: dark → champagne →
white → dark → white → champagne → white → dark → champagne-50 → royal → dark.

## Typography

| Role | Family | Notes |
|---|---|---|
| Display / headings | Cormorant Garamond 500–700 (+ italic) | Garamond lineage evokes Bible typesetting; lining numerals enforced |
| UI / body | Instrument Sans (variable) | Clean, slightly warm grotesque |

Scale (fluid `clamp`): `text-display-xl` (≤ 7rem), `display-lg` (≤ 4.75rem),
`display-md` (≤ 3.25rem), `display-sm` (≤ 2.125rem); body 1–1.125rem with
1.6–1.75 line-height; measure ≤ 40rem (`prose-ministry`).

Conventions: sentence case everywhere. Small gold labels (`.label-gold`) only
where they carry information (a date, a status), never decoratively above
every heading. No single-word italic or colour accents inside headlines.

## Spacing and layout

- Container: `.container-site` with max 82rem and gutters of 16px on phones
  rising to 48px.
- Section padding: `py-24 md:py-32` for primary sections and `py-16 md:py-24`
  for inner pages.
- 12-column grids with asymmetric splits (5/7, 6/6 offset). Layouts vary on
  purpose: editorial lists, timetable, split image, full-bleed dark feature.
- Breakpoints: Tailwind defaults plus `xs` (400px). The desktop nav appears at
  `xl` (1280px); below that the drawer is used.

## Radius and elevation

| Element | Radius |
|---|---|
| Image frames | 2px (`rounded-frame`) |
| Inputs | 6px |
| Panels / tables | 8px |
| Buttons, chips | pill (SRS §5.1 "rounded") |

Shadows are purple-tinted (`shadow-soft`, `shadow-lift`, `shadow-gold`), never
grey.

## Components

**Buttons** (`components/ui/button.tsx`). All are at least 44px tall by
default (`sm` is 36px for dense rows):

- `primary`: royal purple, the default action on light grounds.
- `gold`: the single most important action in a view.
- `outline`: secondary action on light grounds.
- `light`: secondary action on dark grounds.
- `ghost` and `link`.

Trailing icons marked `data-icon="trail"` nudge right on hover.

**Navigation.**

- The header is transparent over dark heroes and becomes solid white after
  24px of scroll.
- Active links get a gold underline and `aria-current`.
- "Our Branches" opens a Radix NavigationMenu, which is keyboard accessible.
- The drawer is a Radix Dialog Sheet with a focus trap, Escape to close, and
  large serif links.

**Hero footer bar.** A hairline divides the slide copy from a footer bar.
The bar carries the official name (the page h1, tablet and up) on the left and
the slide controls on the right. On phones the name sits above the copy.

**Event row.** Uses an editorial row instead of a card: date plate → image →
details → "Book a seat" + "Details".

- The date plate is range-aware: "22" for a single day, "22–31" for a run
  within one month, "Now / in session" for an ongoing programme.
- Sub-programmes show "Part of {parent}".
- On phones the row becomes one column (date inline above the title, then
  copy, a 21:9 image strip, and actions) to keep lists scannable.

**Page hero (inner pages).** Breadcrumb trail, a short gold rule under the
title, and concentric arch line-art on the right. These are the same arch and
gilt motifs as the homepage, so inner pages don't read as a plain coloured
band.

**Timetable.** A real `<table>` from tablet width up and a definition list on
phones.

**Pending.** Any `[ … ]` placeholder renders in muted italic with a dotted
underline (brackets dropped) and a tooltip. It is identifiable without breaking
the layout. `PhaseNotice` marks features scheduled for a later phase.

**Forms.** Labels above inputs, 44px fields, inline errors linked
via `aria-describedby`, and a disabled submit with a spinner while pending.

## Motion

| Pattern | Where | Rule |
|---|---|---|
| Bible intro | first homepage landing | ≈3 s, skippable, never under reduced motion |
| Hero text rise + slow push-in | active slide | CSS keyframes |
| Reveal (fade + 18px rise, 750ms) | section content | once, on enter |
| Stagger | lists | 90ms steps |
| ImageReveal (clip-path wipe) | framed images | once |
| Parallax | conference background | ±60px |
| Route enter | client navigations | 450ms fade + 10px rise; never on first load |
| Hover | links, rows, images | underline grow, 1.05 scale, icon nudge |

Easing: `--ease-gentle` `cubic-bezier(.22,1,.36,1)`; page turns
`cubic-bezier(.45,0,.2,1)`. Only `transform`, `opacity` and `clip-path` are
animated, so there is no layout shift.

**Bible intro gating.** An inline script sets `html[data-intro]` before first
paint to `skip` (returning visitor, non-home landing, or reduced motion) or
`play`. CSS hides the overlay when skipped, so there is no flash. A 4.5s CSS
failsafe removes it if JavaScript fails. Skip options are the button, Escape,
or a click.

## Imagery

Official photography lives in `public/media/{founders,services,church}/` with
web-safe names. Only files referenced by the site belong in `public/`, since
anything there is publicly reachable. Held-back files go in `media-inbox/`.

- **Focal points.** Landscape photos are cropped to portrait frames on phones,
  so slides store `image_position` (CSS `object-position`). Static images pass
  `style={{ objectPosition }}` to `MediaImage`. The hero's slow push-in zooms
  towards the focal point.
- **Hero copy.** It sits on the left on desktop, so choose slide photos whose
  subject is centre-right or evenly spread (crowds, buildings).

- Real photography replaces `/public/placeholders/*`. Use the aspect ratios:
  hero desktop 2400×1260, hero mobile 1080×1440, events 16:10, portraits 4:5,
  School of Ministry 4:5.
- Treatment: full-bleed images sit under a kingdom-purple gradient; framed
  images use a 2px radius, with an optional gilt edge.
- Placeholders are abstract brand artwork (rays, arches, open book, globe),
  regenerated with `npm run placeholders`. They carry a "Placeholder image" tag.
