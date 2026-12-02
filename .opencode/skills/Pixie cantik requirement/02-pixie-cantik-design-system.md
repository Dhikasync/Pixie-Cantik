# Pixie Cantik — Design System

**Document:** 02 / 06\
**Status:** Initial visual foundation (revision 2)\
**Direction:** Modern Minimalist / Warm Editorial

## 1. Design principles

1.  **Quiet confidence:** use restrained typography and generous spacing
    rather than decorative clutter.
2.  **Warm minimalism:** balance clean layouts with warm neutral
    surfaces and natural photography.
3.  **Clear hierarchy:** each section should have one primary message
    and an obvious next action.
4.  **Human and welcoming:** avoid an overly clinical or
    luxury-exclusive tone.
5.  **Consistency:** repeat the same spacing, radii, buttons, and type
    rules throughout the page.

## 2. Brand foundation

**Brand:** Pixie Cantik

**Personality:** modern, minimal, warm, confident, professional,
approachable.

**Visual keywords:** editorial, soft, natural, refined, calm, tactile.

## 3. Colour system

The following are design tokens. Values were re-verified against WCAG
2.x contrast requirements (see §3.1) and can still be tuned during
implementation, provided the ratios are re-checked.

| Token | Value | Previous value | Usage |
|-------|-------|----------------|-------|
| `color-bg` | `#F7F5F0` | — | Main page background, warm off-white |
| `color-surface` | `#FFFFFF` | — | Cards and form surfaces |
| `color-surface-soft` | `#EEE9E1` | — | Alternate section backgrounds |
| `color-text` | `#252522` | — | Main text, charcoal; also dark surfaces (footer, primary button) |
| `color-text-muted` | `#5F5B54` | `#77736C` | Supporting text, helper text, placeholders, sample-content notes |
| `color-text-inverse` | `#F7F5F0` | — | Text on dark surfaces |
| `color-text-inverse-muted` | `#C9C4BA` | — | Supporting text on dark surfaces |
| `color-accent` | `#B79B7B` | — | **Decorative only** on light backgrounds (fills, dividers, large shapes); text/icons only on dark surfaces |
| `color-accent-dark` | `#75593F` | `#8D7358` | Accent text, links, icons, hover/active states on light surfaces |
| `color-border` | `#DED9D0` | — | **Decorative** dividers and card edges only; never the sole indicator of a control |
| `color-border-input` | `#857F76` | — | Borders of inputs, selects, textareas, and secondary buttons |
| `color-error` | `#A63A3A` | `#B54747` | Validation errors (text, icon, field border) |
| `color-success` | `#36664D` | `#47745B` | Demo success feedback (text, icon, panel border) |
| `color-focus-ring` | `#252522` on light surfaces; `#F7F5F0` on dark surfaces | — | Focus indicator (2 px ring with 2 px offset) |

### 3.1 Contrast verification

Ratios were calculated with the WCAG 2.x relative-luminance formula.
Targets: 4.5:1 for normal text, 3:1 for large text and for UI component
boundaries and focus indicators.

**Text and UI colours on light backgrounds**

| Foreground | on `#F7F5F0` | on `#FFFFFF` | on `#EEE9E1` | Verdict |
|------------|-------------:|-------------:|-------------:|---------|
| `#252522` text | 14.11 | 15.37 | 12.72 | Pass |
| `#77736C` muted (previous) | 4.33 | 4.72 | 3.90 | **Fails** on bg and soft |
| `#5F5B54` muted (new) | 6.20 | 6.75 | 5.59 | Pass |
| `#8D7358` accent-dark (previous) | 4.08 | 4.44 | 3.68 | **Fails** for small text |
| `#75593F` accent-dark (new) | 5.92 | 6.45 | 5.34 | Pass |
| `#B79B7B` accent | 2.41 | 2.63 | 2.18 | **Fails**, decorative only |
| `#DED9D0` border | 1.29 | 1.41 | 1.16 | Decorative only; not valid for control boundaries |
| `#857F76` border-input (new) | 3.64 | 3.97 | 3.28 | Pass (≥ 3:1) |
| `#B54747` error (previous) | 4.87 | 5.31 | 4.39 | **Fails** on soft |
| `#A63A3A` error (new) | 5.86 | 6.39 | 5.29 | Pass |
| `#47745B` success (previous) | 4.92 | 5.36 | 4.44 | **Fails** on soft |
| `#36664D` success (new) | 6.09 | 6.64 | 5.49 | Pass |

**Text on filled and dark surfaces**

| Combination | Ratio | Verdict |
|-------------|------:|---------|
| `#FFFFFF` on `#252522` (primary button) | 15.37 | Pass |
| `#F7F5F0` on `#252522` (footer text) | 14.11 | Pass |
| `#C9C4BA` on `#252522` (footer muted text) | 8.85 | Pass |
| `#B79B7B` on `#252522` (accent on dark) | 5.85 | Pass |
| `#FFFFFF` on `#75593F` (primary button hover) | 6.45 | Pass |
| `#252522` on `#B79B7B` (text on accent fill) | 5.85 | Pass |
| `#FFFFFF` on `#B79B7B` | 2.63 | **Fails. Never use white text on the accent.** |
| `#FFFFFF` on `#8D7358` (previous) | 4.44 | **Fails** |

**Focus ring:** `#252522` against `#F7F5F0` is 14.11:1 (light surfaces);
`#F7F5F0` against `#252522` is 14.11:1 (dark surfaces). Both exceed 3:1.

Re-run the checks in browser DevTools after implementation, and again
for any text placed over photography (which is not covered by this
table).

### Colour usage rules

-   Keep most surfaces neutral.
-   Use `color-accent` only as a decorative colour on light backgrounds;
    use `color-accent-dark` for accent text, links, icons, and hover
    states.
-   Primary button: `color-text` background with `color-text-inverse`
    text; hover uses `color-accent-dark` background with white text.
-   Secondary button: transparent background, `color-text` text, and a
    `color-border-input` (or `color-text`) border.
-   Never use `color-border` as the only boundary of an input, select,
    textarea, or button. Use `color-border-input`.
-   Maintain readable contrast for text and controls.
-   Do not use beige text on a light beige background for essential
    information.
-   Placeholder text uses `color-text-muted`.
-   Error and success states must include text or an icon, not colour
    alone.

## 4. Typography

**Fonts (final):**

-   **Display/headings:** Cormorant Garamond.
-   **Body/UI:** DM Sans.

**Usage rules:**

-   Cormorant Garamond is limited to weights **500 and 600**, and only
    for headings (H1–H3), the wordmark, and short editorial pull
    quotes. Keep it at **20 px or larger**; do not use it for body
    text, labels, buttons, navigation, form controls, prices, helper
    text, or sample-content notes.
-   DM Sans handles everything else (weights 400, 500, and 700).
-   Fallback stacks: heading `"Cormorant Garamond", Georgia, "Times New
    Roman", serif`; body `"DM Sans", system-ui, -apple-system, "Segoe
    UI", Roboto, sans-serif`.

**Loading:**

-   Self-host the fonts (WOFF2, Latin subset, which covers "É" and
    Indonesian text) rather than loading from Google Fonts. This avoids
    a third-party request and keeps the page working offline. Use the
    Fontsource packages or copy WOFF2 files to `public/fonts/`. Both
    families are open-licensed; keep their license files with the fonts.
-   Use `font-display: swap`.
-   Preload only the two files needed for the first screen (heading
    weight 600 and DM Sans 400).
-   Declare only the weights listed above to keep the payload small.

Suggested hierarchy:

| Style | Family | Desktop guidance | Mobile guidance | Usage |
|-------|--------|-----------------:|----------------:|-------|
| Display/H1 | Cormorant Garamond | 56–72 px | 40–48 px | Hero headline |
| H2 | Cormorant Garamond | 40–48 px | 32–38 px | Main section headings |
| H3 | Cormorant Garamond | 22–28 px | 20–24 px | Cards/subsections |
| Body large | DM Sans | 18 px | 16–18 px | Lead copy |
| Body | DM Sans | 16 px | 15–16 px | Paragraphs |
| Small | DM Sans | 13–14 px | 13–14 px | Captions/meta, sample-content notes |

Use responsive sizing (for example, Tailwind `clamp()` utilities or
breakpoint classes) rather than forcing exact values at every width.
Keep body line length comfortable, around 60–75 characters where
practical. Form inputs use at least 16 px text so iOS Safari does not
zoom the page on focus.

## 5. Spacing and layout

Use a consistent spacing scale based on 4 px increments:

| Token | Value |
|-------|------:|
| `space-1` | 4 px |
| `space-2` | 8 px |
| `space-3` | 12 px |
| `space-4` | 16 px |
| `space-6` | 24 px |
| `space-8` | 32 px |
| `space-10` | 40 px |
| `space-12` | 48 px |
| `space-16` | 64 px |
| `space-20` | 80 px |
| `space-24` | 96 px |

### Container and grid

-   Use a centred content container with a maximum width around
    1200–1280 px.
-   Use consistent horizontal page padding: approximately 24–32 px
    desktop and 20–24 px mobile.
-   Desktop sections may use a 12-column grid where useful.
-   Keep vertical section spacing generous, but reduce it on mobile.
-   Avoid edge-to-edge text blocks on wide screens.

## 6. Breakpoints

Use Tailwind's defaults unless implementation reveals a clear need to
customize them.

| Name | Width | Design intent |
|------|------:|---------------|
| Small mobile | under 640 px | Single-column, compact spacing (supported down to 360 px) |
| Large mobile / small tablet | 640–767 px | Flexible single-column layouts |
| Tablet | 768–1023 px | Transitional layouts; some two-column sections; collapsed (mobile) navigation |
| Desktop | 1024 px and above | Full grid, two-column hero, horizontal navigation |
| Wide desktop | 1280 px and above | Constrained content width, generous whitespace |

Design mobile-first. Validate at approximately 360 px, 375 px, 768 px,
1024 px, and 1440 px.

## 7. Shape, borders, and elevation

-   **Cards:** subtle 8–16 px radius; avoid excessive pill-shaped
    cards.
-   **Buttons:** modest radius (approximately 4–8 px) or a restrained
    pill only if consistently applied.
-   **Inputs:** 1 px `color-border-input` border and a visible focus
    state.
-   **Borders:** 1 px `color-border` for decorative separation only.
-   **Shadows:** very subtle; use whitespace and background contrast as
    the primary grouping tools.

## 8. Imagery and art direction

### Overall treatment

-   Natural, warm, softly lit photography.
-   Neutral interior materials: wood, stone, linen, warm plaster, muted
    metal.
-   Clean, calm compositions with some negative space.
-   Consistent colour temperature across the gallery.

### Hero

-   Use a salon interior image.
-   Desktop: image occupies the right side of the two-column hero.
-   Mobile: image follows the headline, supporting copy, and CTAs.
-   The hero image is above the fold: do not lazy-load it (see 05 §11).

### Gallery

-   Use a curated mix of salon interior, hair, nail, and skin-care
    imagery.
-   Maintain consistent image quality and colour treatment.
-   Do not imply images depict the actual fictional business. Stock
    photos are illustrative only (see the marker pattern in §9).

### Asset sourcing and licensing

-   **Source:** royalty-free stock photography (for example Unsplash).
-   **Store locally:** download every image and serve it from the
    project (`public/images/`). Do not hotlink to the source site.
-   **License check:** read the source's current license terms at the
    time of download, record the check date, and re-check before any
    public launch. License terms can change.
-   **Content restrictions:** avoid photos with clearly identifiable
    faces and avoid visible brand names, logos, or product labels. Do
    not choose photos that imply a real Pixie Cantik location, staff team, or
    clientele. Also check the license for any restrictions on photos
    that show people or branded items.
-   **Format and size:** WebP. Size budgets are in 05 §11.
-   **Alt text:** alt text lives in 06 (single source) and must be
    written against the final selected photo.
-   **Asset register:** every image is tracked in the asset table in 05
    §11 with these columns: file, source URL, photographer, alt text,
    license, and date license was checked.

## 9. Component foundations

### Buttons

-   **Primary:** charcoal background, light text; reserved for the main
    action.
-   **Secondary:** transparent/light surface with charcoal text and a
    `color-border-input` border.
-   **Text link:** `color-accent-dark` with an underline or clear
    hover/focus state.
-   All buttons require visible hover, focus, active, and disabled
    states where relevant.

### Navigation

-   Sticky top navigation.
-   Brand wordmark on the left.
-   Section links on desktop (About, Services, Gallery). The Contact
    link is hidden until real contact details exist.
-   Primary "Book Now" action.
-   Mobile navigation collapses into an accessible menu below the
    desktop breakpoint (1024 px).
-   Use an opaque or subtly translucent background with sufficient
    contrast while scrolling.
-   The active-section indicator, if implemented, uses an underline or
    weight change, never colour alone.

### Cards

-   Use consistent internal padding.
-   Keep service cards easy to compare.
-   Price should be visually findable but not overpower the service
    name.
-   Avoid excessive ornamentation.

### Form controls

-   Labels remain visible; do not rely on placeholders alone.
-   Required and optional status is indicated with text, "(wajib)" or
    "(opsional)", appended to the label. Do **not** use an asterisk for
    required fields: the asterisk is reserved for the sample-content
    marker below.
-   Error messages appear adjacent to the relevant field, with an icon
    and text in `color-error`; the field border also changes to
    `color-error`.
-   Focus ring must be visible against both light and dark surfaces.

### Sample-content ("Contoh/Demo") marker

One consistent visual language marks every piece of placeholder
content: a small info icon plus a short Indonesian text starting with
**"Contoh:"** (or **"Demo:"** for the booking form), set in the Small
style in `color-text-muted`. The marker is always visible text, never
hover-only, never colour-only, never dismissible, and never in italics.

| Variant | Where | Pattern |
|---------|-------|---------|
| **Section note** | Sections with unverified content: Services (prices), Why Choose (benefits), Gallery (stock photos), Testimonials | One line directly **below the section heading** and above the content: info icon (16 px, decorative, `aria-hidden`) + "**Contoh:** …" |
| **Asterisk + footnote** | Hero statistics | An asterisk appended to each statistic value (for example "5+ years\*"), with one footnote line directly below the statistics row: "\* Angka contoh…" |
| **Card tag** | Each testimonial card | A small tag at the top of the card reading "Contoh testimoni": Small style, 1 px `color-border-input` border, 4 px radius |
| **Demo panel** | Booking section | Stronger variant of the section note: `color-surface-soft` panel with a 1 px `color-border-input` border, an info icon, a "Formulir demo" title, and a short list. Placed **before** the form in the source order (appears above the form on mobile, beside it on desktop) |

Exact wording of all markers lives in 06 §14. Where a marker line sits
inside an otherwise English section, it is Indonesian text and keeps the
page default language (no `lang="en"` on it).

## 10. Motion

-   Prefer subtle transitions (roughly 150–250 ms).
-   Use gentle opacity/transform effects only where they aid
    orientation.
-   Avoid scroll-jacking, excessive parallax, or motion that delays
    access to content.
-   Respect `prefers-reduced-motion`.
-   Smooth-scroll navigation should degrade gracefully when reduced
    motion is enabled.

## 11. Iconography

Use a consistent line-icon style. The implementation may use
`lucide-react`. Icons should support comprehension rather than decorate
every item. Pair meaningful icons with text labels. Decorative icons use
`aria-hidden`.

## 12. Accessibility baseline

-   Semantic HTML and logical heading order.
-   Keyboard-operable navigation and menu.
-   Visible focus indicators.
-   Text and control contrast that meets the verified values in §3.1.
-   Form labels and programmatically associated error messages.
-   Descriptive alt text for informative images; empty alt for
    decorative images.
-   Do not communicate state using colour alone.
-   Respect reduced-motion preferences.
-   Correct `lang` attributes for mixed-language content (rules in 01
    §8).

## 13. Design-system acceptance checklist

-   [ ] Palette is consistent across sections.
-   [ ] All text and UI colour pairs meet the ratios in §3.1.
-   [ ] Heading and body typography are clearly differentiated;
    Cormorant is used only at weight 500/600 and 20 px or larger, and
    never for body/UI.
-   [ ] Fonts are self-hosted with `font-display: swap`.
-   [ ] Spacing follows a repeatable scale.
-   [ ] Buttons and form controls share consistent styles; input borders
    use `color-border-input`.
-   [ ] Mobile layouts preserve hierarchy and readability.
-   [ ] Focus, hover, error, and success states are designed.
-   [ ] The sample-content marker pattern (§9) is applied to every
    placeholder.
-   [ ] Placeholder claims and visuals are not presented as verified
    real-world facts.
-   [ ] Every image is recorded in the asset register with license
    details.
