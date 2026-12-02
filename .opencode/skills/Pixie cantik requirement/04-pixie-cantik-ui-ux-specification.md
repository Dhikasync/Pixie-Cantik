# Pixie Cantik — UI/UX Specification

**Document:** 04 / 06\
**Status:** Interaction and visual behaviour specification (revision 2)

## 1. Experience principles

-   Visitors should understand the brand and its service categories
    within the first screen.
-   The page should feel calm, polished, and welcoming.
-   Primary actions should be easy to identify.
-   Navigation should be predictable and consistent.
-   Booking should feel simple, with clear feedback at every step.
-   Prototype limitations must be communicated honestly.

## 2. Visual direction and language

Follow `02_DESIGN_SYSTEM.md`:

-   Modern Minimalist with warm editorial styling.
-   Off-white and warm neutral surfaces.
-   Charcoal primary text.
-   Warm beige accents (decorative; accent text uses the darker token).
-   Cormorant Garamond headings paired with DM Sans UI/body text.
-   Generous whitespace and natural photography.

### Language and tone

The page is intentionally bilingual. The full rules are in 01 §8; the
UX consequences are:

-   **English:** brand, navigation labels, CTA labels, headlines,
    eyebrows, marketing copy, service names and descriptions, and
    testimonial quotes.
-   **Indonesian:** all functional text: form labels, helper text,
    placeholders, error and success messages, submit and reset buttons,
    demo disclaimers, sample-content markers, contact placeholder text,
    footer demo lines, ARIA labels, skip link, and alt text.
-   Indonesian text addresses the visitor formally as "Anda" and uses
    polite phrasing ("Mohon…").
-   `<html lang="id">` is the default. English text carries `lang="en"`
    on the smallest element containing it (including individual
    `<option>` elements for service names). Do not apply `lang="en"` to
    a whole section that also contains Indonesian text.
-   The testimonial quote is `lang="en"`; its attribution label and
    "Contoh testimoni" tag are Indonesian.
-   The language of every content block is listed in 06.

## 3. Global layout behaviour

### Navbar

-   Sticky at the top of the viewport.
-   Desktop (1024 px and up) links navigate to About, Services, and
    Gallery.
-   **The "Contact" link is hidden** from the navbar and footer until
    real contact details exist. The Contact section stays on the page
    (reachable by scrolling) and the link is re-enabled with a data
    change only (decision recorded in 01 §11).
-   "Book Now" scrolls to Booking.
-   Below 1024 px the navigation collapses into a mobile menu opened by
    a button.
-   Provide a visible focus state.
-   **Active-section indicator:** optional (nice to have, not required
    for acceptance). If implemented, mark the current link with
    `aria-current="location"` and a non-colour cue (underline or
    weight).
-   Anchor targets should account for the sticky header (for example,
    CSS `scroll-margin-top`).
-   A "Lewati ke konten utama" skip link is the first focusable element
    and targets `main`.

### Mobile menu behaviour

| Trigger | Result |
|---------|--------|
| Menu button (click/tap/Enter/Space) | Toggles the menu; button exposes `aria-expanded` and `aria-controls`; label switches between "Buka menu" and "Tutup menu" |
| Escape | Closes the menu and **returns focus to the menu button** |
| Menu button while open | Closes the menu (focus stays on the button) |
| Select a navigation item | Closes the menu and navigates; focus follows the navigation target |
| Click/tap outside the menu | Closes the menu; focus is not forced and follows the element the user interacted with |
| Viewport grows to 1024 px or more | Closes the menu automatically; if focus was inside the panel it moves to the brand link (the menu button is hidden at that width) |

The menu is a dropdown, not a modal: it needs no focus trap and does not
lock page scroll, but it must always offer a clear way to close it and
must not cover the page without one.

### Scroll behaviour

-   Use native anchor links where possible.
-   Smooth scrolling is optional and must respect reduced-motion
    preferences.
-   Do not intercept normal browser navigation unnecessarily.

## 4. Section-level UX specification

Sample-content markers follow the pattern in 02 §9; their wording is in
06 §14. The table summarises where each marker applies.

| Section | Marker |
|---------|--------|
| Hero | Asterisk on each statistic + footnote line |
| About | None (no factual claims in the copy) |
| Services | Section note about sample prices |
| Why Choose | Section note about unverified draft claims |
| Gallery | Section note about stock illustration photos |
| Testimonials | Section note + "Contoh testimoni" tag on every card |
| Booking | Demo disclaimer panel (before the form) |
| Contact | None (neutral text only; no sample data is shown) |
| Footer | Demo notice line |

### Hero

-   Desktop: text left, salon interior image right.
-   Mobile: text and CTAs first, image second, statistics last.
-   Primary CTA "Book Your Visit" targets `#booking`.
-   Secondary CTA "Explore Services" targets `#services`.
-   Statistics (5+ years, 2K+ clients, 4.9 rating) are placeholders:
    each value carries an asterisk and a footnote line sits directly
    below the row.
-   The hero image is not lazy-loaded.

### Brand / trust strip

-   Communicate service categories or brand values (06 §5).
-   Do not use fabricated awards, partner logos, certifications, or
    press mentions.

### About

-   Present the brand story in concise paragraphs (06 §6).
-   Use an image that supports the calm, welcoming atmosphere.
-   Optional CTA navigates to Services.

### Services

-   Every service card shows a name and short description (English).
-   Sample price is visible and formatted consistently in Indonesian
    Rupiah.
-   The service selection in the booking form must use the same
    canonical service list (06 §7) as the cards.
-   A section note under the heading indicates that prices are sample
    prices until verified.

### Why Choose Pixie Cantik

-   Show three draft benefits (06 §8): Experienced Professionals,
    Personalized Treatments, Comfortable Environment.
-   A section note flags that these statements require factual
    confirmation before public launch.

### Gallery

-   Images should crop consistently within their layout containers.
-   Informative images require meaningful alt text (Indonesian, from
    06 §9).
-   Decorative images use empty alt text.
-   If a lightbox is not implemented, do not make images appear
    clickable (no hover zoom, pointer cursor, or focus stop).
-   A section note states that the photos are stock illustrations.

### Testimonials

-   Use sample testimonial records only (06 §10).
-   A section note appears under the heading and a "Contoh testimoni"
    tag appears on every card.
-   Do not fabricate customer names, profile photos, star ratings, or
    review platform badges. Attribution uses neutral labels
    ("Pelanggan Contoh A").

### Booking

-   Keep the form visually distinct and easy to scan.
-   Source order: heading, supporting line, **demo disclaimer panel**,
    then the form. On mobile the disclaimer therefore appears above the
    form; on desktop CSS places it in a side column.
-   Group related controls logically.
-   Use persistent labels; mark required fields with "(wajib)" and the
    optional field with "(opsional)".
-   Display inline errors near the associated field.
-   Disable duplicate submission while validation is processing, if an
    asynchronous simulation is ever added.
-   For the current frontend-only version, do not imply a network
    request occurred.

### Contact / location

-   Display only supplied, verified contact details. None have been
    supplied, so the section shows only neutral Indonesian text such as
    "Detail kontak dan lokasi akan ditambahkan di sini." (06 §12).
-   No placeholder address, phone number, hours, or social link.
-   No map and no map placeholder.

### Footer

-   Repeat key section links: About, Services, Gallery, Book Now
    (Contact hidden, as in the navbar).
-   Ensure all links are functional.
-   No social links, including placeholder ones.
-   Include the demo notice line (06 §13).

## 5. Booking form specification

### Field definitions

| Field | Input type | Required | Validation |
|-------|-----------|----------|------------|
| Full name | Text | Yes | Trimmed value must not be empty |
| Phone number | Tel | Yes | Phone rules in 01 §9 (summary below) |
| Service | Select | Yes | Must match one of the configured service IDs (06 §7) |
| Date | Date | Yes | Must be today or later, by **local** calendar date |
| Time | Select | Yes | Must exactly match one of the fixed sample slots (09:00–19:00, hourly; 06 §11) |
| Notes | Textarea | No | Optional; maximum **300 characters** |

### Validation guidance

-   Validate on submit at minimum.
-   Optionally clear an individual field's error when the user edits
    that field.
-   **Phone:** the canonical rules are in 01 §9. In short: trim; ignore
    spaces, hyphens, and parentheses; accept `08…`, `+62…`, and `62…`;
    the number after the prefix must start with `8` and have 9–12 digits
    (the digit range is an assumption pending verification); mobile
    numbers only. A `0` after `+62`/`62` (for example `+620812…`) gets a
    dedicated hint message. Do not rewrite what the user typed.
-   **Date:** compare local calendar dates consistently; never derive
    "today" from a UTC timestamp. Compute "today" at submit time, not
    at page load. Set the date input's `min` to today as a hint; the
    submit-time check remains authoritative.
-   **Time:** the time field is a select of sample slots, labelled
    "Jam (contoh)". Time options are prototype choices, not actual
    availability. Do not claim a selected time is available. Validate
    against the list, not just non-empty.
-   **Notes:** show a live counter ("0/300 karakter"). Do not truncate
    pasted text silently; validate on submit and show the error if
    longer than 300 characters.
-   Show all messages from 06 §11.

### Form states

| State | Behaviour |
|-------|-----------|
| Idle | Empty form, no errors |
| Editing | User can enter and change values |
| Invalid | Error summary shown; inline errors shown; values retained; focus moves to the first invalid field |
| Success | Form hidden and cleared; demo success panel shown with a reset button |
| Reset | Clears everything, returns to Idle, and moves focus to the first field |

### Submit flow and focus management

1.  User activates the submit button; native reload is prevented.
2.  All fields are validated against the rules above.
3.  **Invalid:** an error summary appears above the form (for example
    "Mohon periksa kembali 2 isian di bawah ini.") with
    `role="alert"`. Each invalid field shows `aria-invalid="true"` and
    an inline message linked via `aria-describedby`. **Focus moves to
    the first invalid field in DOM order** (name, phone, service, date,
    time, notes). Entered values are preserved.
4.  **Valid:** the form is hidden and its values are cleared. The demo
    success panel appears with `role="status"`, and focus moves to the
    panel heading (`tabindex="-1"`) so keyboard and screen-reader users
    land on the message. No summary of entered data is shown, to avoid
    implying a booking record.
5.  The success panel contains a reset button, "Isi Formulir Lagi".
    Activating it returns the form to Idle (empty) and focuses the
    first field.

### Success message

Copy is defined in 06 §11.5. The wording must remain clear that nothing
was transmitted, stored, or booked, and must never say "Booking
confirmed" or equivalent.

### Error message examples

All messages are Indonesian and polite (full list with keys in 06
§11.4):

-   "Mohon isi nama lengkap Anda."
-   "Mohon masukkan nomor telepon seluler yang valid, misalnya 0812 3456
    7890."
-   "Mohon pilih layanan."
-   "Mohon pilih tanggal hari ini atau tanggal mendatang."
-   "Mohon pilih contoh jam."
-   "Catatan maksimal 300 karakter."

## 6. Interaction details

| Element | Interaction | Expected result |
|---------|-------------|-----------------|
| Skip link | Activate | Focus moves to `main` |
| Brand wordmark | Click | Scroll to top |
| Desktop nav link | Click | Scroll to section |
| Mobile menu button | Click | Open/close menu |
| Mobile menu | Escape | Close; focus returns to menu button |
| Mobile menu | Click outside | Close; focus not forced |
| Mobile nav link | Click | Navigate and close menu |
| Book Now | Click | Scroll to booking |
| Book Your Visit | Click | Scroll to booking |
| Explore Services | Click | Scroll to services |
| Service card | Non-interactive by default | No misleading click affordance |
| Gallery image | Non-interactive (no lightbox) | No misleading click affordance |
| Booking field | Focus/type/select | Standard input behaviour |
| Submit button | Click | Validate fields; show errors (focus first invalid field) or the demo success panel |
| Reset button ("Isi Formulir Lagi") | Click | Clear form and feedback; focus first field |

## 7. Responsive UX rules

-   Support widths from 360 px upward.
-   Mobile navigation must not cover the page without a clear way to
    close it.
-   Buttons should have comfortable touch targets (aim for at least 44 ×
    44 CSS px).
-   Inputs should be full width on narrow screens and use at least 16 px
    text to prevent iOS Safari from zooming on focus.
-   Avoid tiny multi-column form layouts on mobile.
-   The demo disclaimer panel appears before the form on mobile.
-   Service cards and testimonials must remain readable without
    horizontal scrolling.
-   Hero image must not push the main message and CTAs too far below the
    initial viewport.
-   Prevent horizontal overflow from oversized headings, images, or
    grids.

## 8. Accessibility requirements

-   Use `header`, `nav`, `main`, `section`, and `footer` landmarks
    appropriately; provide a skip link.
-   Each section has a meaningful heading (or an accessible name for the
    heading-less trust strip) and a stable ID (list in 05 §9).
-   Maintain logical heading order (one `h1`; sections use `h2`).
-   Use buttons for actions and links for navigation.
-   Ensure all controls are keyboard accessible.
-   Show visible focus styles.
-   Associate labels and error text with inputs (`aria-describedby`,
    `aria-invalid`).
-   Announce form feedback: error summary with `role="alert"`, success
    panel with `role="status"`.
-   Use `aria-expanded` and `aria-controls` for the mobile menu.
-   Maintain adequate colour contrast using the verified tokens in 02
    §3.
-   Set `lang` correctly for mixed-language content (§2).
-   Respect reduced-motion settings.
-   Do not use placeholder text as the only label.

## 9. Content integrity rules

The following content is not verified and must be treated as
placeholder:

-   5+ years, 2K+ clients, 4.9 rating.
-   Service prices.
-   Professional experience and other benefit claims.
-   Testimonials.
-   Stock photos, which are illustrative and not the real studio.
-   Any sample opening hours, address, phone number, social profile, or
    availability (none are displayed; time slots are sample times).

Each item is marked with the pattern in 02 §9 (see the table in §4).
Before public release, replace with verified details or remove.

## 10. UX quality assurance

-   [ ] Navbar works with mouse, touch, and keyboard.
-   [ ] Mobile menu opens/closes and navigates; Escape closes it and
    returns focus to the button; clicking outside closes it; growing the
    viewport closes it.
-   [ ] Contact link is absent from the navbar and footer.
-   [ ] Hero CTAs reach correct sections.
-   [ ] Sticky header does not obscure section headings.
-   [ ] Form labels are persistent and readable; required/optional
    status is shown in text.
-   [ ] Required validation works.
-   [ ] Phone validation matches the table in 01 §9, including
    `+620812…` rejection.
-   [ ] Time must be one of the sample slots.
-   [ ] Notes over 300 characters are rejected.
-   [ ] Invalid submission retains user input, shows an error summary,
    and focuses the first invalid field.
-   [ ] Past dates are rejected; today and tomorrow are accepted.
-   [ ] Success panel replaces the form, is announced, and the reset
    button restores an empty form.
-   [ ] Demo success message does not imply a real booking.
-   [ ] Demo disclaimer appears before the form on mobile.
-   [ ] All placeholder content carries the marker pattern.
-   [ ] `lang` attributes are correct for English blocks.
-   [ ] Reduced-motion preference is respected.
-   [ ] Keyboard focus is visible throughout.
