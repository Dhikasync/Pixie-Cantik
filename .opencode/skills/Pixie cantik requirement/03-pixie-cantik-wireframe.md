# Pixie Cantik — Wireframe Specification

**Document:** 03 / 06\
**Status:** Low-fidelity structure (revision 2)\
**Method:** Section-by-section, desktop and mobile

## 1. Page structure

Single-page landing page, in this order:

1.  Navbar
2.  Hero
3.  Brand / trust strip
4.  About
5.  Services
6.  Why Choose Pixie Cantik
7.  Gallery
8.  Testimonials
9.  Booking
10. Contact (neutral text only; not linked from the navbar)
11. Footer

All copy shown in the wireframes is illustrative; the actual copy is in
06. Section IDs are listed in 05 §9.

## 2. Global navigation

### Desktop

```text
┌──────────────────────────────────────────────────────────────────────┐
│ Pixie Cantik            About   Services   Gallery        [Book Now] │
└──────────────────────────────────────────────────────────────────────┘
```

-   Sticky at the top.
-   Brand mark links to the top of the page.
-   Section links (About, Services, Gallery) scroll to their respective
    anchors.
-   "Contact" is intentionally not shown until real contact details
    exist (decision recorded in 01 §11).
-   "Book Now" scrolls to Booking.

### Mobile

```text
┌────────────────────────────────┐
│ Pixie Cantik          [Menu ≡] │
└────────────────────────────────┘
```

-   Menu opens an accessible navigation panel or dropdown with About,
    Services, Gallery, and Book Now.
-   Selecting a section closes the menu and scrolls to the target.
-   "Book Now" remains easy to find.

## 3. Hero

### Content

-   Eyebrow, headline, supporting copy, CTAs: see 06 §4.
-   Headline: "Beauty is an attitude. Make it yours."
-   Primary CTA: "Book Your Visit"
-   Secondary CTA: "Explore Services"
-   Visual: salon interior (stock photo).
-   Placeholder statistics: 5+ years, 2K+ clients, 4.9 rating. They
    carry an asterisk, with a footnote line below the row, because they
    are fictional placeholders (marker pattern in 02 §9).

### Desktop wireframe

```text
┌──────────────────────────────────────────────────────────────────────┐
│                                                                      │
│  [EYEBROW / BRAND NOTE]          ┌────────────────────────────────┐  │
│                                  │                                │  │
│  Beauty is an attitude.          │        SALON INTERIOR          │  │
│  Make it yours.                  │             IMAGE              │  │
│                                  │                                │  │
│  Short supporting copy...        └────────────────────────────────┘  │
│                                                                      │
│  [Book Your Visit] [Explore Services]                                │
│                                                                      │
│  5+ years*         2K+ clients*         4.9 rating*                  │
│  * Angka contoh, bukan data nyata.                                   │
└──────────────────────────────────────────────────────────────────────┘
```

-   Two columns: text left, image right.
-   Statistics and footnote below CTAs, visually subordinate.

### Mobile wireframe

```text
┌──────────────────────────────┐
│ [EYEBROW]                    │
│ Beauty is an attitude.       │
│ Make it yours.               │
│ Supporting copy...           │
│ [Book Your Visit]            │
│ [Explore Services]           │
│                              │
│ ┌──────────────────────────┐ │
│ │     SALON INTERIOR       │ │
│ │          IMAGE           │ │
│ └──────────────────────────┘ │
│                              │
│  5+ years*  2K+ clients*     │
│  4.9 rating*                 │
│  * Angka contoh...           │
└──────────────────────────────┘
```

-   Stack content vertically.
-   Order: headline/copy/CTAs, image, statistics with footnote.

## 4. Brand / trust strip

A slim horizontal band between Hero and About.

Content: concise service categories and a brand value (see 06 §5). No
unsupported awards, partner logos, certifications, or press mentions.

Desktop: items arranged in one horizontal row.\
Mobile: wrap onto multiple lines; avoid clipping content and avoid
horizontal scrolling.

## 5. About

### Content

-   Headline: "A little care goes a long way."
-   Short brand story (06 §6).
-   Supporting image, ideally an interior or treatment detail.
-   Optional small text link to Services.

### Desktop

```text
┌──────────────────────────────────────────────────────────────────────┐
│  ┌──────────────────────────┐   ABOUT Pixie Cantik                  │
│  │                          │   A little care goes a long way.       │
│  │       IMAGE              │   Short studio introduction...        │
│  │                          │   [Explore Services]                  │
│  └──────────────────────────┘                                       │
└──────────────────────────────────────────────────────────────────────┘
```

### Mobile

Image first, then eyebrow, heading, paragraph, and optional CTA.

## 6. Services

### Content

Service names, descriptions, sample prices, and images come from the
canonical service list in **06 §7**. Prices are fictional placeholders
and are flagged with a section note under the heading.

### Desktop

```text
┌──────────────────────────────────────────────────────────────────────┐
│                         OUR SERVICES                                 │
│              Thoughtful care, from head to toe.                      │
│     (i) Contoh: harga di bawah ini hanya contoh...                   │
│                                                                      │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │
│  │ IMAGE        │ │ IMAGE        │ │ IMAGE        │ │ IMAGE        │ │
│  │ Hair Styling │ │ Hair Coloring│ │ Nail Treat.  │ │ Facial       │ │
│  │ Description  │ │ Description  │ │ Description  │ │ Description  │ │
│  │ Rp75.000     │ │ Rp250.000    │ │ Rp85.000     │ │ Rp150.000    │ │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘ │
└──────────────────────────────────────────────────────────────────────┘
```

### Mobile

-   One card per row, or a two-column grid only when cards remain
    readable.
-   Each card includes service name, description, sample price, and
    image.
-   Avoid horizontal carousels as the only way to access services.

## 7. Why Choose Pixie Cantik

Three benefit blocks, with copy in 06 §8: Experienced Professionals,
Personalized Treatments, Comfortable Environment.

These are draft brand claims. Confirm they are true before public use;
until then a section note ("Contoh: …") sits under the heading.

Layout: section heading, section note, then three benefit
blocks/cards. On mobile, stack vertically.

## 8. Gallery

-   Curated image grid showing interior, hair, nails, and skin-care
    themes (06 §9).
-   A section note under the heading states that the photos are stock
    illustrations, not the real studio.
-   Desktop: asymmetrical or balanced grid with varied image
    proportions.
-   Mobile: two columns or a single-column layout depending on image
    legibility.
-   Images should have consistent visual treatment and appropriate alt
    text. Images are not clickable (no lightbox in this prototype).

## 9. Testimonials

-   Heading and short introduction.
-   A section note under the heading, and a "Contoh testimoni" tag on
    every card.
-   Three testimonial cards as placeholder content (06 §10).
-   Never invent real customer identities, photos, or verified review
    claims.

Desktop: three cards in a row.\
Mobile: cards stack vertically.

## 10. Booking

### Section content

-   Heading inviting the visitor to request a visit (06 §11).
-   Brief explanation that this is a demo booking form.
-   A demo disclaimer panel (06 §11.2).
-   Form fields:
    1.  Full name
    2.  Phone number
    3.  Service
    4.  Date
    5.  Time (select of fixed sample slots, labelled as sample times)
    6.  Optional notes
-   Submit button.
-   Validation and demo success feedback.

### Desktop

```text
┌──────────────────────────────────────────────────────────────────────┐
│  BOOKING                                                             │
│  Book Your Visit                                                     │
│  A short line of supporting copy.                                   │
│                                                                      │
│  ┌─────────────────────────────────────┐  ┌────────────────────────┐ │
│  │ Nama lengkap    [_______________]   │  │ (i) Formulir demo      │ │
│  │ Nomor telepon   [_______________]   │  │ • Data tidak dikirim   │ │
│  │ Layanan         [Pilih layanan  ▾]  │  │ • Janji temu tidak     │ │
│  │ Tanggal         [______________]    │  │   dikonfirmasi         │ │
│  │ Jam (contoh)    [Pilih contoh jam▾] │  │ • Jam hanya contoh     │ │
│  │ Catatan         [_______________]   │  └────────────────────────┘ │
│  │                                     │                             │
│  │        [Kirim Permintaan (Demo)]    │                             │
│  └─────────────────────────────────────┘                             │
└──────────────────────────────────────────────────────────────────────┘
```

### Mobile

```text
┌──────────────────────────────┐
│ BOOKING                      │
│ Book Your Visit              │
│ Supporting line...           │
│ ┌──────────────────────────┐ │
│ │ (i) Formulir demo        │ │  ← disclaimer BEFORE the form
│ │ • Data tidak dikirim...  │ │
│ └──────────────────────────┘ │
│ Nama lengkap (wajib)         │
│ [__________________________] │
│ ... other fields ...         │
│ [  Kirim Permintaan (Demo) ] │
└──────────────────────────────┘
```

-   Single-column form.
-   The demo disclaimer panel appears **before** the form so it is read
    first.
-   Full-width inputs and submit button.
-   Error messages directly below their fields.
-   Success message announced accessibly; after success the form is
    replaced by the success panel with a reset button.

**Important:** successful client-side validation is not an appointment
confirmation. No data is transmitted or persisted in this prototype.

## 11. Contact / location

-   Section heading and one or two lines of neutral Indonesian text
    (06 §12), for example "Detail kontak dan lokasi akan ditambahkan di
    sini."
-   No placeholder address, phone number, business hours, or social
    profile.
-   No map and no map placeholder.
-   Not linked from the navbar or footer until real details exist.

```text
┌──────────────────────────────────────────────────────────────────────┐
│                           CONTACT                                    │
│                         Get in Touch                                 │
│        Detail kontak dan lokasi akan ditambahkan di sini.            │
└──────────────────────────────────────────────────────────────────────┘
```

Desktop and mobile: a single centred text block.

## 12. Footer

-   Brand name and short positioning line.
-   Section navigation links: About, Services, Gallery, Book Now
    (Contact is hidden until real details exist).
-   Copyright line and a short demo notice (06 §13).
-   No social links, including placeholder ones.
-   Avoid displaying fake contact details.

## 13. Navigation and user flows

### Primary browsing flow

```text
Landing page
   ├── Explore Services → Services
   ├── About → About
   ├── Gallery → Gallery
   └── Book Now / Book Your Visit → Booking
```

### Booking flow

```text
Booking section
   ↓
Read demo disclaimer
   ↓
Enter contact details
   ↓
Choose service, date, and sample time
   ↓
Enter optional notes
   ↓
Submit
   ├── Invalid → error summary + field errors, focus on first invalid field → edit form
   └── Valid → demo success panel (form hidden) → optional "fill in again" reset
```

## 14. Responsive behaviour summary

| Section | Desktop | Mobile |
|---------|---------|--------|
| Navbar | Horizontal links | Collapsible menu |
| Hero | Text/image two-column | Stacked |
| Trust strip | Horizontal row | Wrap / compact row |
| About | Image + text columns | Stacked |
| Services | Four-column cards | One/two columns |
| Benefits | Three columns | Stacked |
| Gallery | Multi-column grid | Two/one columns |
| Testimonials | Three columns | Stacked |
| Booking | Form + demo panel (side by side) | Demo panel first, then single-column form |
| Contact | Single centred text block | Single centred text block |
| Footer | Multi-column | Stacked |

## 15. Wireframe review checklist

-   [ ] Section order is consistent.
-   [ ] Every section has a clear purpose.
-   [ ] Hero CTAs have clear destinations.
-   [ ] Booking is reachable from the navbar and hero.
-   [ ] Mobile order is intentional and usable (disclaimer before form).
-   [ ] No essential information is hidden in a carousel.
-   [ ] Placeholder claims are marked (section note, asterisk, or tag).
-   [ ] Contact has no address, phone, map, or social placeholder, and
    footer has no social links.
-   [ ] Navbar and footer match (no Contact link).
