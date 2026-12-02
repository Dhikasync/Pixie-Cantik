# Pixie Cantik — Technical Specification

**Document:** 05 / 06\
**Status:** Initial implementation blueprint (revision 2)\
**Frontend:** React + Vite + Tailwind CSS (v4)

## 1. Technical goals

-   Build a single-page, responsive landing page.
-   Keep UI components reusable and easy to maintain.
-   Keep content data and copy separate from presentation; 06 is the
    source of truth.
-   Implement booking form validation entirely in the browser, with the
    validation logic covered by unit tests.
-   Avoid unnecessary backend or state-management complexity for the
    prototype.

## 2. Technology stack

| Technology | Purpose |
|------------|---------|
| React | UI component framework |
| Vite | Development server and build tool |
| Tailwind CSS | Utility-first styling |
| lucide-react | Consistent line icons |
| JavaScript (ES modules, `.jsx`) | Application logic |
| Vitest | Unit tests for validation and date utilities |

No backend is required.

### 2.1 Baseline versions and decisions

Versions below are the baseline as of this revision. Confirm the
current releases before project setup and pin them in `package.json`.

| Item | Decision |
|------|----------|
| Language | **JavaScript** (not TypeScript), proportionate to the prototype size. Use JSDoc comments for data shapes. Migrating to TypeScript later remains straightforward. |
| Node.js | Node 22 LTS (22.12 or newer) or Node 24 LTS. Node 20 reached end of life in April 2026 and should not be used for new work. |
| Vite | **Vite 8**, which requires Node 20.19+ or 22.12+. |
| React | Current React 19.x. |
| Tailwind CSS | **v4**, using the Vite plugin. Tokens are configured CSS-first (theme variables declared in `index.css`), not with a `tailwind.config.js` as in v3. Token names from 02 §3 map to theme variables (for example `--color-bg`, `--color-text-muted`, `--color-border-input`) and fonts to `--font-heading` and `--font-body`. v4 targets modern browsers (Safari 16.4+, Chrome 111+, Firefox 128+); older iOS versions are unsupported. |
| Test runner | Vitest (use a release compatible with the chosen Vite version). |
| Package manager | npm (lockfile committed). |

### 2.2 Build and deployment baseline

-   **Target:** static hosting (any static host).
-   **Base path:** default `/` (site served from a domain root). The
    Vite `base` option must be configurable through an environment
    variable so the build can be served from a sub-path (for example
    GitHub Pages at `/pixie-cantik/`). *(Assumption: the actual host is not decided.)*
-   All asset URLs (images, fonts, favicon) must be base-path aware:
    build them from the base URL rather than hard-coding a leading `/`.
-   Run the production build and preview it locally before delivery.

### 2.3 Page metadata and SEO

The page is a fictional demo and must not be indexed.

-   `<html lang="id">`.
-   `<title>`, meta description, and `theme-color`: values in 06 §3
    (Indonesian).
-   `<meta name="robots" content="noindex, nofollow">`. Do **not** also
    block the page in `robots.txt`: a crawler that cannot fetch the page
    never sees the `noindex` tag. If the host supports it, also send an
    `X-Robots-Tag: noindex` header.
-   Favicon (`favicon.svg`).
-   No canonical URL, sitemap, or structured data (not a real business).
-   Remove or replace the `noindex` tag only as part of a real launch.

## 3. Suggested project structure

```text
pixie-cantik/
├── public/
│   ├── images/              # locally stored WebP stock photos
│   ├── fonts/               # self-hosted WOFF2 (if not using Fontsource)
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── TrustStrip.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── WhyChooseUs.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── Testimonials.jsx
│   │   │   ├── Booking.jsx
│   │   │   └── Contact.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── SectionHeading.jsx
│   │       ├── DemoNote.jsx
│   │       ├── ServiceCard.jsx
│   │       └── FormField.jsx
│   ├── data/                # content from 06
│   │   ├── copy.js
│   │   ├── services.js
│   │   ├── timeSlots.js
│   │   ├── gallery.js
│   │   ├── testimonials.js
│   │   └── navigation.js
│   ├── hooks/
│   ├── utils/
│   │   ├── bookingValidation.js
│   │   ├── bookingValidation.test.js
│   │   ├── date.js
│   │   └── date.test.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

This is a suggested structure, not a requirement to create every folder
in advance. Keep the architecture proportionate to the size of the
prototype.

## 4. Component hierarchy

```text
App
├── Navbar
├── main
│   ├── Hero
│   ├── TrustStrip
│   ├── About
│   ├── Services
│   │   └── ServiceCard
│   ├── WhyChooseUs
│   ├── Gallery
│   ├── Testimonials
│   ├── Booking
│   │   └── FormField
│   └── Contact
└── Footer
```

`DemoNote` (the sample-content marker, 02 §9) is used by Services,
WhyChooseUs, Gallery, Testimonials, and the Hero statistics footnote.
Shared UI components should be introduced where they reduce duplication
without hiding simple markup behind unnecessary abstraction.

## 5. Content data

All values live in **06**; the data files in `src/data/` mirror it. This
document defines only the shapes. Do not duplicate values here or in
components.

### Services (`services.js`)

Use stable IDs so the service cards and the booking select share one
source of truth.

| Field | Type | Notes |
|-------|------|-------|
| `id` | string | Stable ID (for example `hair-styling`); used as the select value |
| `name` | string | English |
| `description` | string | English |
| `price` | number | Sample price in rupiah |
| `priceLabel` | string | Formatted label, for example `Rp75.000` |
| `image` | object | `{ src, alt, width, height }` |
| `image.src` | string | Local path under `images/` (base-path aware) |
| `image.alt` | string | Indonesian alt text from 06 §7.3 |
| `image.width`, `image.height` | number | Intrinsic pixel dimensions, used to reserve layout space |

These are sample prices only. Keep that status visible in the UI until
verified.

### Time slots (`timeSlots.js`)

An ordered list of 11 slot values, `"09:00"` through `"19:00"`, hourly
(06 §11.3). The label equals the value.

### Gallery (`gallery.js`)

Each item has `id`, `src`, `alt` (Indonesian), `width`, `height`, and
`category` (`interior`, `hair`, `nails`, or `skin`). Values in 06 §9.

### Testimonials (`testimonials.js`)

Store sample testimonials separately and include `isPlaceholder: true`
on each record. Fields: `id`, `quote` (English), `authorLabel`
(Indonesian neutral label), `serviceId` (optional, references a service
ID), `isPlaceholder`. The UI must show the "Contoh testimoni" tag on
every card and the section note. Values in 06 §10.

### Navigation (`navigation.js`)

Each item has `label`, `href`, `showInNav`, and `showInFooter`. The
`contact` item has both flags set to `false` until real contact details
exist; enabling the link is a data-only change. "Book Now" is flagged as
the primary CTA.

### Copy (`copy.js`)

Holds all other strings from 06: hero, trust strip, About, benefits,
booking copy, form labels and placeholders, messages, contact, footer,
and sample-content markers. Message keys (for example `phone.invalid`)
match 06 §11.4.

## 6. Booking data model

```js
const initialBookingForm = {
  customerName: "",
  phone: "",
  service: "",
  bookingDate: "",
  bookingTime: "",
  notes: "",
};
```

No user data should be sent to a server or persisted in local storage
for this prototype. After a successful submission the values are cleared
from state.

## 7. Booking validation

Validation is a **pure function** in `utils/bookingValidation.js`:

-   **Input:** `values` (the data shape above) and a `context` object
    holding `today` (a local `YYYY-MM-DD` string), `serviceIds`, and
    `timeSlots`.
-   **Output:** an object mapping each invalid field name to a message
    key from 06 §11.4 (an empty object means valid). The UI maps keys to
    Indonesian copy.
-   **Single source of data:** `serviceIds` is derived from the
    `services` array (for example by mapping it to its `id` values) and
    `timeSlots` comes from `timeSlots.js`. The code must not hard-code
    service IDs or time values anywhere else.
-   The function does not call `Date`, the DOM, or any global state, so
    it is fully testable.

### Rules

| Field | Rule | Message key |
|-------|------|-------------|
| `customerName` | Trimmed value is not empty | `name.required` |
| `phone` | See the phone algorithm below | `phone.required`, `phone.invalid`, `phone.extraZero` |
| `service` | Value is in `serviceIds` | `service.required` |
| `bookingDate` | Not empty, matches `YYYY-MM-DD`, and is greater than or equal to `context.today` (string comparison is safe for ISO dates) | `date.required` (empty or malformed), `date.past` |
| `bookingTime` | Value exactly equals one of `timeSlots` | `time.required` |
| `notes` | Trimmed length is at most 300 characters (`NOTES_MAX_LENGTH`, single constant) | `notes.tooLong` |

### Phone algorithm

The canonical rules and example table are in 01 §9. Implementation
order:

1.  Trim. If the result is empty, return `phone.required`.
2.  Remove spaces, hyphens, and parentheses.
3.  Match the result against the shape: an optional leading `+`, then
    digits only, then one accepted prefix (`0`, `62`, or `+62`).
    Anything else returns `phone.invalid`.
4.  If the prefix is `62` or `+62` and the next digit is `0`, return
    `phone.extraZero`.
5.  The remaining national number must start with `8` and contain
    **9–12 digits**; otherwise return `phone.invalid`. *(Digit range is
    an assumption to verify.)*

The phone field is never rewritten; any normalization is for display or
future integration only.

### Implementation notes

-   A valid time value only means the field matches a configured sample
    slot; it does not mean the time is available.
-   Past-hour slots for the current day are not filtered (known
    prototype limitation).
-   When the project moves beyond a prototype, run the same rules again
    on the server (section 14).

### Local date handling

-   "Today" must be the **local calendar date of the visitor's device**,
    never derived from a UTC timestamp. Taking the date from a UTC ISO
    string is wrong in WIB (UTC+7) between 00:00 and 07:00 local time,
    when the UTC date is still the previous day and the rule would
    wrongly accept yesterday.
-   `utils/date.js` exposes a helper that formats a `Date` as `YYYY-MM-DD`
    from its local year, month, and day parts.
-   Compute `today` at **submit time**, not at page load, so a page left
    open past midnight stays correct. The date input's `min` attribute is
    only a hint.

## 8. Form state

Use local React state; no global state library is needed.

Suggested state:

-   `values`: current form values.
-   `errors`: field-level validation message keys.
-   `status`: `idle`, `invalid`, or `success`.

Submission flow:

1.  Prevent native page reload.
2.  Compute `today` (local) and validate current values.
3.  If errors exist: set `errors`, set `status` to `invalid`, render the
    error summary (`role="alert"`) with the count, and **move focus to
    the first invalid field in DOM order** (name, phone, service, date,
    time, notes). Preserve entered values. Inline errors use
    `aria-invalid="true"` and `aria-describedby` pointing at the message
    element.
4.  Otherwise: clear `values`, clear `errors`, set `status` to `success`,
    hide the form, and show the success panel (`role="status"`) with
    focus moved to its heading (`tabindex="-1"`).
5.  The demo-only notice must explain that no request was sent, stored,
    or confirmed.
6.  The reset action ("Isi Formulir Lagi") sets `status` back to `idle`
    with empty values and focuses the first field.

Do not label the success state "Booking confirmed".

## 9. Navigation implementation

-   Use semantic anchor links with section IDs.
-   Use CSS `scroll-margin-top` on section targets to account for the
    sticky navbar.
-   Mobile menu behaviour (full table in 04 §3):
    -   boolean React state for open/closed;
    -   Escape closes it and returns focus to the menu button;
    -   clicking outside closes it (document-level listener, removed on
        close);
    -   a `min-width: 1024px` media-query listener closes it when the
        viewport grows;
    -   selecting an item closes it;
    -   the button exposes `aria-expanded` and `aria-controls`.
-   The active-section indicator (IntersectionObserver) is optional.

### Section IDs

| Section / element | ID | In navbar | In footer |
|-------------------|----|-----------|-----------|
| App wrapper (brand link target, scroll to top) | `top` | Brand wordmark | — |
| Main content (skip-link target) | `main` | — | — |
| Hero | `hero` | — | — |
| Brand / trust strip | `values` | — | — |
| About | `about` | Yes | Yes |
| Services | `services` | Yes | Yes |
| Why Choose Pixie Cantik | `why-choose` | — | — |
| Gallery | `gallery` | Yes | Yes |
| Testimonials | `testimonials` | — | — |
| Booking | `booking` | Yes ("Book Now") | Yes ("Book Now") |
| Contact | `contact` | **No** (hidden until real data exists) | **No** |
| Footer | `footer` (landmark `footer`; no navigation target needed) | — | — |

Each section's heading has an ID following the pattern `<id>-heading`
and the section references it with `aria-labelledby`. The trust strip
has no visible heading and uses an `aria-label` instead (06 §3).
`scroll-margin-top` applies to every section ID in the table.

## 10. Styling implementation

-   Configure Tailwind v4 theme variables for the colour tokens in 02 §3
    (including `color-border-input`, `color-text-inverse`, and
    `color-text-inverse-muted`) and for the two font families.
-   Use mobile-first responsive classes; support 360 px and up.
-   Keep reusable container and section spacing conventions.
-   Use `clamp()` for fluid display typography if appropriate.
-   Use consistent image aspect ratios and `object-cover` where cropping
    is intended.
-   Fonts: self-host Cormorant Garamond (500, 600) and DM Sans (400,
    500, 700) with `font-display: swap`, Latin subset, and preload for
    the first-screen files only (02 §4).
-   Inputs use at least 16 px text.
-   Add global `scroll-behavior` only with a reduced-motion override.

## 11. Asset requirements

Suggested asset categories:

-   Hero: warm, modern salon interior.
-   About: interior detail or calm treatment setting.
-   Services: representative hair, nail, and facial images (preferably
    detail shots without identifiable faces).
-   Gallery: cohesive salon and beauty imagery.

### Handling rules

-   Source: royalty-free stock (for example Unsplash). **Download and
    store locally** in `public/images/`; never hotlink.
-   **Check the source's current license terms** at download time,
    record the date, and re-check before any public launch.
-   Avoid clearly identifiable faces and visible brand names, logos, or
    product labels. Do not imply a real Pixie Cantik location or staff team.
-   Format: WebP. Source images should be about 1600 px wide at most.
-   Size budgets *(assumptions; adjust after visual review)*: hero ≤ 200
    KB, About ≤ 150 KB, each service image ≤ 80 KB, each gallery image
    ≤ 120 KB, for a total of roughly 1.4 MB.
-   Provide intrinsic `width` and `height` for every image to prevent
    layout shift.
-   **Hero image: do not lazy-load.** Load it eagerly with high fetch
    priority. All below-the-fold images use lazy loading and async
    decoding.
-   Alt text comes from 06 (single source) and is checked against the
    final photo.

### Asset register

Filled in as photos were selected (Pexels stock, downloaded and hosted
locally). Source URL, photographer, and license details are recorded
below.

| Asset ID | Local file | Source URL | Photographer | Alt text | License | License checked on |
|----------|-----------|------------|--------------|----------|---------|--------------------|
| `hero` | `images/hero-salon-interior.webp` | https://www.pexels.com/photo/backwash-chairs-in-modern-beauty-salon-7195805/ | Max Vakhtbovych | 06 §4 | Pexels License | 2026-12-02 |
| `about` | `images/about-salon-detail.webp` | https://www.pexels.com/photo/backwash-chair-in-contemporary-beauty-studio-7195812/ | Max Vakhtbovych | 06 §6 | Pexels License | 2026-12-02 |
| `service-hair-styling` | `images/service-hair-styling.webp` | https://www.pexels.com/photo/close-up-of-the-hands-of-a-hairdresser-at-work-6487888/ | Matheus Wladeka | 06 §7.3 | Pexels License | 2026-12-02 |
| `service-hair-coloring` | `images/service-hair-coloring.webp` | https://www.pexels.com/photo/woman-getting-a-haircut-3993320/ | cottonbro studio | 06 §7.3 | Pexels License | 2026-12-02 |
| `service-nail-treatment` | `images/service-nail-treatment.webp` | https://www.pexels.com/photo/close-up-of-a-cosmetician-doing-womans-nails-16041434/ | Andrea Mosti | 06 §7.3 | Pexels License | 2026-12-02 |
| `service-facial-treatment` | `images/service-facial-treatment.webp` | https://www.pexels.com/photo/white-cloth-and-white-plastic-containers-on-a-white-surface-8015807/ | Cup of Couple | 06 §7.3 | Pexels License | 2026-12-02 |
| `gallery-1` … `gallery-6` | `images/gallery-1.webp` … `gallery-6.webp` | Recorded per photo in `ASSETS.md` | — | 06 §9.2 | Pexels License | 2026-12-02 |

Asset checklist:

-   [ ] Image source and usage rights are appropriate and recorded in
    the register.
-   [ ] Current license terms were read at download time.
-   [ ] Images are stored locally, optimized (WebP), and correctly sized
    within the budgets.
-   [ ] Alt text is descriptive where images convey information.
-   [ ] Decorative images have empty alt text.
-   [ ] No identifiable faces or visible brand marks.
-   [ ] Images do not falsely imply a real Pixie Cantik location or staff team.

## 12. Performance and quality

-   Avoid adding large dependencies for simple interactions.
-   Use responsive image sizes and WebP.
-   Lazy-load below-the-fold images; **never lazy-load the hero image**.
-   Prevent layout shift by reserving image dimensions/aspect ratios.
-   Keep console free of avoidable errors and warnings.
-   Check build output before delivery.

## 13. Testing checklist

### Unit tests (Vitest)

Run the date tests with the time zone set to `Asia/Jakarta` so the WIB
edge case is real.

| Area | Case | Expected |
|------|------|----------|
| Date | `today` = `2026-12-02`; date `2026-12-01` (yesterday) | `date.past` |
| Date | `today` = `2026-12-02`; date `2026-12-02` (today) | Valid |
| Date | `today` = `2026-12-02`; date `2026-12-03` (tomorrow) | Valid |
| Date | Empty or malformed date | `date.required` |
| Local date helper | System time `2026-12-02T18:30:00Z` in `Asia/Jakarta` (01:30 local on Dec 3) | `2026-12-03` (not `2026-12-02`) |
| Phone | Every valid row in 01 §9 | No phone error |
| Phone | Every invalid row in 01 §9 | `phone.invalid`, or `phone.extraZero` for `+62081234567890` and `62081234567890` |
| Phone | Empty or whitespace-only | `phone.required` |
| Time | Each of the 11 slots | Valid |
| Time | Empty, `08:00`, `19:30`, `20:00` | `time.required` |
| Service | Each ID from `services` | Valid |
| Service | Empty, unknown ID | `service.required` |
| Service | A newly added entry in `services` | Accepted without changing validation code |
| Name | Empty or whitespace-only | `name.required` |
| Notes | 300 characters / 301 characters / empty | Valid / `notes.tooLong` / valid |
| Whole form | All fields valid | Empty error object |

### Functional

-   [ ] All navigation anchors work.
-   [ ] Sticky navbar behaves correctly.
-   [ ] Mobile menu opens/closes and navigates; Escape, outside click,
    and viewport growth close it; focus returns to the button on Escape.
-   [ ] Contact link is enabled for launch prep and points to the Contact
    section; the section renders the placeholder channels (WhatsApp,
    Instagram, Email) added during prototype finishing.
-   [ ] Hero CTAs navigate correctly.
-   [ ] Service cards render from data.
-   [ ] The service select options come from the same data as the cards.
-   [ ] Booking form accepts valid input.
-   [ ] Required-field errors display correctly.
-   [ ] Invalid submission preserves values, shows the error summary, and
    focuses the first invalid field.
-   [ ] Past dates are rejected; today and tomorrow are accepted.
-   [ ] Demo success state replaces the form, is announced, is accurate
    and explicit, and the reset button works.
-   [ ] Sample-content markers were removed at the user's request; the
    single footer demo notice remains.

### Responsive

-   [ ] 360 px mobile.
-   [ ] 375 px mobile.
-   [ ] 768 px tablet.
-   [ ] 1024 px laptop.
-   [ ] 1440 px desktop.
-   [ ] No horizontal overflow.
-   [ ] Text and controls remain readable and usable.

### Browsers and devices

-   [ ] Desktop Chrome, plus at least one of Firefox or Safari.
-   [ ] **Chrome on Android** (real device or emulator): menu, date
    input, selects, and sticky header.
-   [ ] **Safari on iOS** (real device preferred): date input and
    `min` behaviour, select pickers, no zoom on input focus, sticky
    header and anchor offsets, and that Tailwind v4 renders correctly
    (Safari 16.4+).

### Accessibility

-   [ ] Semantic landmarks and heading order.
-   [ ] Keyboard navigation, including the skip link.
-   [ ] Visible focus.
-   [ ] Form labels and associated errors; `role="alert"` and
    `role="status"` announce as intended.
-   [ ] Accessible mobile menu state.
-   [ ] Reduced-motion support.
-   [ ] Meaningful image alt text.
-   [ ] Correct `lang` attributes on English blocks.
-   [ ] Contrast spot-checked against 02 §3.1.

## 14. Future integration boundaries

If this prototype becomes a real business website, separately plan and
implement:

-   Backend booking endpoint.
-   Database and data retention policy.
-   Real appointment availability and conflict prevention.
-   Server-side validation (re-applying the rules in §7).
-   Privacy notice and consent requirements.
-   Secure handling of phone numbers and notes.
-   Confirmation delivery through an approved channel.
-   Admin workflow for accepting or rejecting requests.
-   Re-enabling the Contact link and removing the `noindex` tag once
    real details and a real launch exist; both were completed during
    prototype launch prep (Contact link enabled with placeholder
    channels, `noindex` removed).

These are future considerations, not part of the current prototype.
