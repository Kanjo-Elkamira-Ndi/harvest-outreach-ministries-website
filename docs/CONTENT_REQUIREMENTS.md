# Content requirements (for the church media team)

## Content guide received — 02 December 2026

"Harvest Tribe Global — Official Website Content Guide" v1.0 is now on the site
verbatim (headings in sentence case): every page, the Founders' letter,
mandate, history, mission, vision, values, ministries, branches, events,
charity, testimonies, media, contact, footer and SEO titles. It resolves the
earlier questions about the ministry name, the Founders' names and spelling
(Apostle **Westley** Munyah and Pastor Ethel **Wesley**), the "Hand of God"
building (the Damas branch) and House of Transformation's location.

### Still needed (from the guide's own checklist, §12)

- [ ] **History, 14 February 2007:** who "me" refers to, and "Brother" or
      "Pastor" Ernest. The paragraph is published as supplied, with a visible
      confirmation note.
- [ ] **Biographies and photos:** full approved bios for Apostle Westley
      Munyah, Pastor Ethel Wesley and Pastor Dr. Carine, plus a portrait of
      Pastor Dr. Carine.
- [ ] **Leadership approval** of the mission, vision and values (published as
      supplied).
- [ ] **Ministry departments:** official names and which are active. The page
      notes they await confirmation.
- [ ] **Branch schedules:** confirm all three are current.
- [ ] **USA headquarters:** public address, official email and telephone.
- [ ] **Map links:** verified links (or exact addresses) for each branch.
      Search links are used until then.
- [ ] **YouTube channel URL:** every "Watch on YouTube" button stays hidden,
      with a visible note, until it is set in `src/content/site.ts` →
      `youtube.url`.
- [ ] **Social accounts:** reconfirm the Instagram and Facebook URLs. The
      Instagram handle still reads "harvestoutreachministriesintl".
- [ ] **Gathering 2.0 details:** venue, daily times, approved speakers,
      registration details, and whether "Ministers Conference", "The Gathering
      of Kingdom Lions" and "All Night Services" remain the registration options
      (SRS FR-18).
- [ ] **Charity:** real activity reports, photographs and beneficiary consent.
- [ ] **Testimonies:** real testimonies with documented permission. Never
      sample ones.
- [ ] **School of Ministry:** dates, venues and topics when the next sessions
      are scheduled. They will be published as an event.
- [ ] **Photography:** for each branch (only Hand of God has one), and for
      charity and outreach.
- [ ] **Logo:** confirm whether the emblem with "TV" is the ministry's
      official logo for Harvest Tribe Global.

The sections below predate the guide and are kept for the record; items the
guide answered are superseded.

## Received — November 2026 (first photo batch)

Ten photographs, now in `public/media/` (one held back in `media-inbox/`):

| Used for | File |
|---|---|
| Founders together (homepage welcome) | `media/founders/founders-together.jpg` |
| Apostle portrait (About), carousel slide 2 | `media/founders/apostle-preaching.jpg` |
| Homepage welcome inset, Ministers Conference | `media/founders/apostle-ministering.jpg` |
| Rev. Ethel portrait (About) | `media/founders/rev-ethel.jpg` |
| Carousel slide 1, conference feature | `media/services/candlelight-worship.jpg` |
| Carousel slide 3, Gathering of Kingdom Lions | `media/services/candlelight-service-2.jpg` |
| Carousel slide 4, All Night Services | `media/services/candlelight-service-1.jpg` |
| School of Ministry (homepage, page, event) | `media/services/teaching-service.jpg` |
| About → history | `media/church/head-church.jpg` |
| About → Our Founders (studio portrait) | `media/founders/founders-portrait.jpg` |

### Questions raised by this batch

- [ ] **Surname spelling.** The files say "Westley"; the SRS says "Rev. Ethel
      **Wesley**". The site uses the SRS spelling until this is confirmed.
- [x] **Apostle's full name.** Confirmed as Apostle Westley Munyah; used across
      the site (founders copy and image alt text).
- [ ] **Head church name.** The building's sign reads "THE HAND OF GOD", which
      matches none of the three SRS branches. What is this building called, and
      is it one of the branches? Captioned only "Our head church in Yaoundé".
- [ ] **Watermarked photo.** `Apostle Westley.jpg` carries a "DUNAMIS
      WORSHIP CENTER" watermark, so it is held back in `media-inbox/`. Please
      send an unwatermarked original if it should be used.
- [ ] **Higher resolution.** The photos are 1,000–1,280px wide. They are fine on
      phones and laptops but soft on large screens. Please send originals of at
      least 2,400px wide, especially for the carousel.
- [ ] **Harvest Tribe Global** (carousel slide 5) still uses placeholder art.

Everything below is currently a visible placeholder on the site. Static copy is
edited in `src/content/site.ts`; database content is in `prisma/seed.ts` until
the admin modules ship (Phase 4), after which administrators edit it directly.

## Brand

- [x] Official logo — received (JPEG on black), processed into transparent PNGs
      and icons by `scripts/process-logo.mjs`. A vector (SVG/AI/EPS) original
      would still be better for print and very large sizes.
- [ ] **Logo "TV".** The emblem reads "H" with "TV" beside it. Is this the
      church's own logo, or the Harvest TV media-arm logo? If the church has a
      separate mark, please send it.
- [ ] Is **"From Glory to Glory"** (in the logo) the ministry's official tagline?
- [ ] Confirm the public name: "Harvest Outreach Ministries **International**"
      vs "Harvest Outreach Ministries **Yaoundé**" (both are used today).
- [x] Favicon / app icon — generated from the logo emblem.

## Leadership (FR-61, FR-62)

- [x] Apostle Westley Munyah — full name ✅, title ✅, short biography (80–150 words) still needed. Portrait ✅ received.
- [ ] Rev. Ethel Wesley — confirm title and spelling, short biography. Portrait ✅ received.
- [ ] Portraits: 4:5, at least 1200×1500, plain or softly lit background.

## About (FR-28, FR-29)

- [ ] Church history (200–400 words).
- [ ] Mission statement.
- [ ] Vision statement.
- [ ] Core values (3–6, one line each).
- [x] Short welcome message from the Founders for first-time visitors (homepage) — supplied by the media team (Nov 2026).

## Ministries and training (FR-31 – FR-35)

- [ ] List of departments/arms, each with a name and a 1–2 sentence description.
- [ ] School of Ministry: overview, audience, schedule, venue, duration,
      requirements, start date (and end date, if any).

## Branches (FR-56, FR-59)

For each of House of Glory, Land of Grace and Mercy, House of Transformation:

- [ ] Street address / landmark (**House of Transformation location is unknown**).
- [ ] Google Maps pin link.
- [ ] Contact phone (WhatsApp-capable?).
- [ ] Optional photo (16:10).
- [ ] Confirm service names and times (taken from SRS §3.8.1).

## Events (FR-10)

- [ ] Gathering of Kingdom Lions & Ministers Conference: daily schedule, venue,
      speakers, nightly All Night Service start time, description, banner image.
- [ ] Is registration per programme (current model) or one registration for the
      whole conference?

## Contact (FR-36 – FR-39)

- [ ] Church email address.
- [ ] Main phone number and WhatsApp number.
- [ ] Head-office address in Yaoundé.

## Harvest Tribe Global (FR-63 – FR-65)

- [ ] Short description and vision.
- [ ] Expected launch period.
- [ ] Branding, if it differs from the main ministry.
- [ ] City/state (once known).

## Homepage carousel (FR-45, FR-50)

For each of the five slides, provide **two crops** of the same photo:

| Slide | Subject suggestion | Desktop | Mobile |
|---|---|---|---|
| 1 Conference | previous conference / worship | 2400×1260 | 1080×1440 |
| 2 School of Ministry | class / study | 2400×1260 | 1080×1440 |
| 3 Branches | congregation / building | 2400×1260 | 1080×1440 |
| 4 Welcome | Founders or worship | 2400×1260 | 1080×1440 |
| 5 Harvest Tribe Global | USA team / announcement art | 2400×1260 | 1080×1440 |

Keep important subjects in the right-hand two-thirds on desktop (headline sits
left) and the upper half on mobile.

## Other

- [ ] Featured scripture for the homepage (placeholder: Matthew 9:37–38 KJV).
- [ ] Photo consent: confirm that people shown in photographs have agreed.
- [ ] Any further official social accounts. **Only Instagram and Facebook are
      linked; no others will be added without confirmation.**
