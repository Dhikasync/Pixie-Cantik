# Pixie Cantik — Project Requirements

**Document:** 01 / 06\
**Status:** Planning baseline (revision 2)\
**Product type:** Dummy salon landing page / frontend prototype\
**Language:** Mixed language. English for brand and marketing content; Indonesian for functional text (see "Language rules" in §8)

## 1. Project overview

Pixie Cantik is a fictional beauty salon brand used to build a
polished, responsive landing page. The website should communicate a
modern, welcoming, professional beauty studio and guide visitors toward
exploring services or submitting a booking enquiry through a
frontend-only form.

This is a prototype. It is not connected to a real salon, booking
calendar, database, payment provider, or messaging service.

## 2. Project goals

1.  Present the fictional brand clearly and consistently.
2.  Make salon services and sample prices easy to scan.
3.  Establish visual trust through the studio story, benefits, gallery,
    and clearly labelled sample testimonials.
4.  Provide a simple booking-form interaction that demonstrates the
    intended customer journey.
5.  Deliver a responsive experience across desktop and mobile.
6.  Create a maintainable React codebase that can be extended later.

## 3. Target audience

General adult customers who are interested in hair, nail, and skin-care
salon services.

### Audience needs

-   Understand what services are offered.
-   Get a quick indication of sample pricing.
-   See the atmosphere and style of the studio.
-   Understand why they might choose the studio.
-   Find contact/location information when real details become
    available.
-   Submit a booking request without a complicated process.

## 4. Brand and product positioning

**Brand name:** Pixie Cantik

**Positioning:** A modern, welcoming beauty studio offering hair, nail,
and skin treatments in a comfortable, professional environment.

**Brand personality:**

-   Modern and minimal
-   Warm and welcoming
-   Confident, not intimidating
-   Professional and approachable

The brand is fictional. Avoid implying that the business, staff, client
count, ratings, location, or testimonials are real.

## 5. Scope

### In scope

-   Single-page landing page.
-   Responsive navigation.
-   Hero section with primary and secondary calls to action.
-   Brand/trust strip.
-   About section.
-   Services and sample prices.
-   Why Choose Pixie Cantik section.
-   Gallery section.
-   Sample testimonials.
-   Booking form with client-side validation, fixed sample time slots,
    and a demo success state.
-   Contact section containing neutral placeholder text only (no
    address, no map).
-   Footer.
-   Basic accessibility and responsive behaviour.

### Out of scope for this prototype

-   Backend or API.
-   Database or persistent storage.
-   User accounts or authentication.
-   Payment processing.
-   Real-time staff or appointment availability.
-   Sending SMS, WhatsApp, or email confirmations.
-   Real appointment confirmation.
-   Admin dashboard or CMS.
-   Analytics integrations.

## 6. Functional requirements

| ID | Requirement | Acceptance criteria |
|----|-------------|---------------------|
| FR-01 | Navigate page sections | Navbar links scroll to the matching section. |
| FR-02 | Sticky navigation | Navbar remains accessible while scrolling without obscuring content. |
| FR-03 | Hero primary CTA | "Book Your Visit" scrolls to the booking section. |
| FR-04 | Hero secondary CTA | "Explore Services" scrolls to the services section. |
| FR-05 | View services | Services show name, short description, and sample price, rendered from the data defined in 06. |
| FR-06 | View brand content | About, benefits, gallery, and testimonial sections are present. |
| FR-07 | Submit booking form | User can enter the defined booking fields. |
| FR-08 | Validate booking form | Required fields, phone format, date, time slot, and notes length are checked client-side using the rules in §9. |
| FR-09 | Demo success state | Valid submission shows a clear demo success message, not a confirmed appointment. |
| FR-10 | Responsive layout | Content adapts to mobile, tablet, and desktop widths. |
| FR-11 | Mixed-language content | English brand/marketing content and Indonesian functional text follow the rules in §8; `lang` attributes are set accordingly. |
| FR-12 | Sample-content markers | All placeholder content carries the marker pattern defined in 02 §9. |

## 7. Non-functional requirements

-   **Usability:** clear hierarchy, readable text, obvious calls to
    action.
-   **Responsive design:** no horizontal overflow at supported viewport
    widths (360 px and up).
-   **Accessibility:** semantic landmarks, keyboard-accessible controls,
    visible focus, form labels, and contrast that meets WCAG 2.1 AA
    (verified values in 02 §3).
-   **Performance:** optimize and appropriately size image assets
    (WebP, size budgets in 05 §11); avoid unnecessary dependencies.
-   **Maintainability:** reusable components, with all copy and content
    data separated from layout and sourced from 06.
-   **Honesty:** fictional claims, prices, ratings, testimonials, and
    contact information must remain identifiable as placeholders, using
    the marker pattern in 02 §9.

## 8. Content baseline

### Content source

All copy and content data (hero copy, trust strip, About story,
benefits, service data, gallery data, testimonials, booking copy, form
messages, contact text, footer text) live in **06_CONTENT_COPY.md**. This
document does not duplicate them. Where a value is needed here (for
example the hero headline), 06 is authoritative.

### Language rules

The site uses mixed language by design.

| Content type | Language |
|--------------|----------|
| Brand name and wordmark | Proper noun (no `lang` needed) |
| Navigation labels, CTA labels, section eyebrows and headings | English |
| Marketing/editorial copy (hero supporting copy, trust strip, About, benefit descriptions) | English |
| Service names and descriptions | English |
| Sample testimonial quotes | English (attribution label and "sample" tag are Indonesian) |
| Functional text: form labels, helper text, placeholders, validation and status messages, submit/reset buttons, demo disclaimers, "Contoh"/"Demo" markers, contact placeholder text, footer demo/legal lines, ARIA labels, skip link, image alt text, page title and meta description | Indonesian |

**Indonesian tone:** formal and polite. Address the visitor as "Anda";
start requests and error messages with "Mohon…". Avoid "kamu", "kak",
slang, and exclamation-heavy phrasing.

**English tone:** warm, plain, and confident; no superlatives or
verifiable claims.

**HTML language attributes:**

-   `<html lang="id">` is the default for the whole page.
-   Put `lang="en"` on the smallest element that contains English text
    (heading, paragraph, button/link, card, or an individual `<option>`
    holding an English service name).
-   Do not put `lang="en"` on a whole `<section>` that also contains
    Indonesian text (for example a sample-content note or an
    Indonesian helper text).
-   The language of each content block is listed in 06.

**Formatting conventions:** prices use Indonesian Rupiah formatting
(`Rp75.000`: dot as thousands separator, no space). The native date
input follows the browser locale; no custom date formatting is applied.

### Hero

-   Headline: "Beauty is an attitude. Make it yours."
-   Supporting copy, eyebrow, and CTA labels: see 06 §4.
-   Primary CTA: "Book Your Visit"
-   Secondary CTA: "Explore Services"
-   Hero visual: salon interior (stock photo, see 02 §8 and 05 §11).

### Placeholder statistics

-   5+ years
-   2K+ clients
-   4.9 rating

These are visual placeholders only. They are displayed with an asterisk
and a footnote (02 §9). Do not present them as verified business facts.
Before any public launch, replace them with substantiated figures or
remove the statistics.

### Services and sample prices

The canonical service list (ID, name, description, sample price, image
path, image alt text) is defined in **06 §7**. All sample prices are
fictional and must be verified before public use.

### Supporting content

-   About, benefits, trust strip, testimonials, booking copy, contact
    text, and footer text: see 06.
-   Benefit statements require factual confirmation before launch.
-   Testimonials: fictional placeholder copy only. Do not represent
    these as genuine customer reviews.
-   Contact details: no real address, phone number, opening hours, or
    social account has been supplied. The Contact section shows neutral
    text only: no placeholder address, no placeholder phone number, no
    map.

## 9. Booking form requirements

### Fields

| Field | Key | Requirement |
|-------|-----|-------------|
| Full name | `customerName` | Required |
| Phone number | `phone` | Required; validated with the phone rules below |
| Service | `service` | Required; must match a service ID from the canonical service list (06 §7) |
| Date | `bookingDate` | Required; must be today or later, using the local calendar date |
| Time | `bookingTime` | Required; must be one of the fixed sample slots below |
| Notes | `notes` | Optional; maximum 300 characters |

### Data shape

```json
{
  "customerName": "",
  "phone": "",
  "service": "",
  "bookingDate": "",
  "bookingTime": "",
  "notes": ""
}
```

### Phone validation rules (canonical)

This section is the single source of truth for phone validation. 04 and
05 reference it and must not diverge from it.

1.  Trim leading and trailing whitespace.
2.  Ignore spaces, hyphens, and parentheses anywhere in the value. A
    `+` is allowed only as the first character. Any other character
    (letters, dots, slashes, and so on) makes the value invalid.
3.  Accepted prefixes: `08…` (local), `+62…`, and `62…`. After removing
    the prefix (`0`, `+62`, or `62`), the remaining national number must
    start with `8`. A `0` directly after `+62` or `62` is invalid.
4.  Length: the national number (after the prefix is removed) must have
    **9–12 digits**. In local format this equals 10–13 digits including
    the leading `0`. *(Assumption: verify against the current Indonesian
    mobile numbering plan.)*
5.  Mobile numbers only. Landline numbers (for example `021…`) are
    rejected in this prototype. *(Assumption.)*

The value is kept exactly as the user typed it. Normalizing to a
`+62…` display or integration format is optional and out of scope.

| Input | Valid? | Reason |
|-------|--------|--------|
| `0812 3456 7890` | Valid | Spaces ignored; national number has 11 digits |
| `0812-3456-7890` | Valid | Hyphens ignored |
| `(0812) 3456 7890` | Valid | Parentheses ignored |
| `0851234567` | Valid | Shortest accepted (9-digit national number) |
| `0812345678901` | Valid | Longest accepted (12-digit national number) |
| `+62 812 3456 7890` | Valid | `+62` prefix |
| `+6281234567890` | Valid | `+62` prefix, no separators |
| `6281234567890` | Valid | `62` prefix |
| `+62081234567890` | Invalid | Common mistake: extra `0` after `+62` |
| `62081234567890` | Invalid | Extra `0` after `62` |
| `0812345` | Invalid | Too short (6-digit national number) |
| `08123456789012` | Invalid | Too long (13-digit national number) |
| `021 5551 2345` | Invalid | Landline, not accepted in this prototype |
| `0812-ABC-7890` | Invalid | Contains letters |
| `+0812 3456 7890` | Invalid | `+` must be followed by `62` |
| `812345678901` | Invalid | No accepted prefix |
| `0812.3456.7890` | Invalid | Dots are not in the ignored set *(assumption; may be relaxed later)* |
| *(empty)* | Invalid | Required |

### Time slots

-   The time field is a select with a **fixed list of sample slots**:
    every hour from 09:00 to 19:00 inclusive (11 slots). The list is
    defined in 06 §11.
-   The field is labelled as sample times ("contoh jam"). The slots are
    **not** real availability and the UI must never claim a slot is
    available.
-   Validation checks that the submitted value exactly matches one of
    the configured slots; an empty or unknown value is invalid.
-   The prototype does not hide or disable slots that have already
    passed on the current day. *(Known limitation.)*

### Form behaviour

-   Show field-level validation feedback.
-   Preserve entered values when validation fails.
-   Prevent submission when required values are invalid.
-   On valid submission, show a demo success state.
-   Explain that the request is not sent or stored and that no
    appointment is confirmed.
-   After success, the form is hidden, entered values are cleared, and a
    reset action returns the form to its idle state (details in 04 §5).

## 10. Success measures for the prototype

-   All planned page sections are implemented.
-   The page works at mobile (360 px and up) and desktop widths.
-   Both hero CTAs navigate to their intended sections.
-   Booking validation behaves as specified, including the phone, time
    slot, date, and notes rules.
-   No placeholder content is presented as verified fact; section-level
    sample-content markers were removed at the user's request, with the
    single footer demo notice retained.
-   Language rules and `lang` attributes are applied consistently.
-   The codebase is structured for straightforward future changes.

## 11. Decisions and open items

### Confirmed decisions

-   Design direction: Modern Minimalist, with a warm editorial feel.
-   Palette direction: off-white, charcoal, warm beige (values revised
    for contrast in 02 §3).
-   Frontend stack: React + Tailwind CSS (versions in 05 §2).
-   Booking: frontend-only booking form prototype.
-   Wireframing: section-by-section, considering desktop and mobile.
-   Hero: two-column desktop layout; stacked mobile layout.
-   Navbar: sticky; booking and services CTAs scroll to their sections.
-   **Mixed language:** brand, headlines, navigation, and service names
    and descriptions are in English; functional text (form labels,
    placeholders, errors, submit button, success message, demo
    disclaimers, "contoh" markers, contact placeholder text) is in
    Indonesian.
-   **Indonesian address style:** formal "Anda", polite tone ("Mohon…").
-   **Imagery:** royalty-free stock photos (for example Unsplash),
    downloaded and hosted locally.
-   **Fonts:** Cormorant Garamond (headings) + DM Sans (body/UI).
-   **Contact navigation:** the "Contact" link is enabled for launch prep
    and points to a Contact section holding placeholder channels (see
    `copy.contact.channels`: WhatsApp, Instagram, Email). Re-enable to
    verified details when they exist.
-   **Footer:** no social links; a placeholder WhatsApp line was added
    during launch prep and must be replaced with verified details.

### Open before public launch

-   Real business address and map location.
-   Phone/WhatsApp and social links (and re-enabling the Contact link).
-   Verified service list, descriptions, duration, and prices.
-   Real staff credentials and business claims.
-   Genuine customer reviews with permission.
-   Actual booking workflow and availability rules.
-   Final photography selection and a re-check of the current license
    terms for every image.
-   Verification of the phone digit range against the current Indonesian
    numbering plan.
