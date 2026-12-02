# Pixie Cantik — Content & Copy

**Document:** 06 / 06\
**Status:** Single source of truth for copy and content data\
**Language:** Mixed. See the `Lang` column on each block; rules in 01 §8

## 1. Purpose and rules

-   This is the **only** place where copy and content data are defined:
    hero copy, trust strip, About story, benefits, services, gallery,
    testimonials, booking copy, form messages, contact text, footer
    text, and all UI strings. Documents 01–05 refer here and must not
    duplicate values.
-   Data files in `src/data/` mirror this document (shapes in 05 §5).
-   `Lang` values: `en` = English (`lang="en"` on the element), `id` =
    Indonesian (page default).
-   Indonesian text is formal ("Anda") and polite ("Mohon…").
-   **No verifiable claims:** the copy contains no founding year, client
    count, awards, certifications, staff credentials, locations, or
    ratings. The only such figures are the placeholder statistics in §4,
    which are marked.
-   Anything unverified carries a marker from §14.
-   When editing, keep the English/Indonesian split: do not translate
    brand or marketing copy into Indonesian, or functional text into
    English.

## 2. Language quick reference

| Content | Lang |
|---------|------|
| Brand, nav, CTAs, eyebrows, headings | en |
| Hero supporting copy, trust strip, About, benefit descriptions | en |
| Service names and descriptions | en |
| Testimonial quotes | en |
| Everything functional (forms, messages, markers, contact text, footer lines, ARIA, alt text, title/meta) | id |

## 3. Page metadata and global strings

| Item | Lang | Value |
|------|------|-------|
| `<html lang>` | — | `id` |
| Page title | id | Pixie Cantik — Situs Demo (Prototipe) |
| Meta description | id | Prototipe landing page untuk merek fiktif Pixie Cantik. Bukan bisnis nyata; layanan, harga, dan testimoni hanyalah contoh. |
| Robots meta | — | `noindex, nofollow` |
| `theme-color` | — | `#F7F5F0` |
| Skip link | id | Lewati ke konten utama |
| Main nav `aria-label` | id | Navigasi utama |
| Footer nav `aria-label` | id | Navigasi footer |
| Menu button (closed) | id | Buka menu |
| Menu button (open) | id | Tutup menu |
| Trust strip `aria-label` | id | Layanan dan nilai Pixie Cantik |

### 3.1 Navigation items

| Label (en) | Target | In navbar | In footer |
|------------|--------|-----------|-----------|
| About | `#about` | Yes | Yes |
| Services | `#services` | Yes | Yes |
| Gallery | `#gallery` | Yes | Yes |
| Contact | `#contact` | **No** (hidden until real details exist) | **No** |
| Book Now | `#booking` | Yes (primary CTA) | Yes |

Wordmark: "Pixie Cantik" (links to `#top`).

## 4. Hero

| Element | Lang | Copy |
|---------|------|------|
| Eyebrow | en | Hair · Nails · Skin |
| Headline (H1) | en | Beauty is an attitude. Make it yours. |
| Supporting copy | en | Hair, nails, and skin care in a warm, welcoming space. A modern studio where you can relax, refresh, and feel like yourself. |
| Primary CTA | en | Book Your Visit (→ `#booking`) |
| Secondary CTA | en | Explore Services (→ `#services`) |

**Statistics (placeholders):**

| Value | Label (en) | Displayed as |
|-------|-----------|--------------|
| 5+ | years | 5+ years\* |
| 2K+ | clients | 2K+ clients\* |
| 4.9 | rating | 4.9 rating\* |

Footnote (id): `* Angka contoh untuk keperluan demo, bukan data nyata.`

**Image:** `images/hero-salon-interior.webp`\
Alt (id): Interior salon yang hangat dengan cermin, kursi, dan pencahayaan lembut

## 5. Brand / trust strip

Four short items (en), shown in one row on desktop and wrapped on mobile:

1.  Hair Care
2.  Nail Care
3.  Skin Care
4.  A Welcoming Space

## 6. About

| Element | Lang | Copy |
|---------|------|------|
| Eyebrow | en | About Pixie Cantik |
| Heading (H2) | en | A little care goes a long way. |
| Paragraph 1 | en | Pixie Cantik is a modern, welcoming space for hair, nail, and skin-care treatments. We believe self-care should feel simple, comfortable, and unhurried. |
| Paragraph 2 | en | Every visit is shaped around you: your style, your routine, and what makes you feel most like yourself. Whether it is a quick trim or a little time to unwind, you are welcome here. |
| Text link | en | Explore Services (→ `#services`) |

**Image:** `images/about-salon-detail.webp`\
Alt (id): Detail ruang salon yang tenang dengan material kayu dan kain linen

## 7. Services

### 7.1 Section copy

| Element | Lang | Copy |
|---------|------|------|
| Eyebrow | en | Our Services |
| Heading (H2) | en | Thoughtful care, from head to toe. |
| Section note | id | **Contoh:** harga di bawah ini hanya contoh dan belum diverifikasi. |

### 7.2 Canonical service list

This is the only definition of the services. Cards and the booking
select both read from it.

| ID | Name (en) | Description (en) | Price (number) | Price label |
|----|-----------|------------------|---------------:|-------------|
| `hair-styling` | Hair Styling | Haircut and styling | 75000 | Rp75.000 |
| `hair-coloring` | Hair Coloring | Hair colouring service | 250000 | Rp250.000 |
| `nail-treatment` | Nail Treatment | Nail care treatment | 85000 | Rp85.000 |
| `facial-treatment` | Facial Treatment | Facial skin-care treatment | 150000 | Rp150.000 |

All prices are fictional sample content and must be verified before
public use.

### 7.3 Service images

Alt text is a draft and must be re-checked against the final photos.

| ID | Image path | Alt (id) |
|----|-----------|----------|
| `hair-styling` | `images/service-hair-styling.webp` | Tangan penata rambut menyisir rambut panjang |
| `hair-coloring` | `images/service-hair-coloring.webp` | Rambut yang sedang diwarnai dengan kuas pewarna di atas lembaran foil |
| `nail-treatment` | `images/service-nail-treatment.webp` | Tangan dengan kuku berwarna netral yang tertata rapi |
| `facial-treatment` | `images/service-facial-treatment.webp` | Perlengkapan perawatan wajah netral tertata di atas handuk putih |

## 8. Why Choose Pixie Cantik

| Element | Lang | Copy |
|---------|------|------|
| Eyebrow | en | Why Choose Pixie Cantik |
| Heading (H2) | en | Care that feels personal. |
| Section note | id | **Contoh:** pernyataan di bawah ini masih draf dan belum diverifikasi. |

| Benefit (en) | Description (en) | Suggested icon (lucide) |
|--------------|------------------|-------------------------|
| Experienced Professionals | Skilled stylists and therapists who care about the details. | `Scissors` |
| Personalized Treatments | Every service is shaped around your needs, preferences, and routine. | `Sparkles` |
| Comfortable Environment | A warm, calm space where you can relax from the moment you arrive. | `Sofa` |

All three statements require factual confirmation before public launch.

## 9. Gallery

### 9.1 Section copy

| Element | Lang | Copy |
|---------|------|------|
| Eyebrow | en | Gallery |
| Heading (H2) | en | The look and feel of Pixie Cantik. |
| Section note | id | **Contoh:** foto berikut adalah foto stok sebagai ilustrasi, bukan foto studio atau staf yang sebenarnya. |

### 9.2 Gallery images

Images are not clickable. Alt text is a draft; re-check against the
final photos.

| ID | Category | Image path | Alt (id) |
|----|----------|-----------|----------|
| `gallery-1` | interior | `images/gallery-1.webp` | Sudut salon dengan kursi dan cermin dalam nuansa netral yang hangat |
| `gallery-2` | hair | `images/gallery-2.webp` | Gelombang rambut panjang yang tertata rapi, difoto dari belakang |
| `gallery-3` | nails | `images/gallery-3.webp` | Kuku berwarna netral dengan bentuk yang rapi |
| `gallery-4` | skin | `images/gallery-4.webp` | Botol perawatan kulit tanpa label merek di atas handuk putih |
| `gallery-5` | interior | `images/gallery-5.webp` | Detail tanaman dan rak kayu di ruang salon |
| `gallery-6` | hair | `images/gallery-6.webp` | Sisir dan gunting di atas meja kayu |

## 10. Testimonials

### 10.1 Section copy

| Element | Lang | Copy |
|---------|------|------|
| Eyebrow | en | Testimonials |
| Heading (H2) | en | What guests might say. |
| Introduction | en | A preview of how guest stories will appear here. |
| Section note | id | **Contoh:** testimoni berikut adalah data sampel, bukan ulasan pelanggan yang sebenarnya. |
| Card tag (every card) | id | Contoh testimoni |

### 10.2 Sample testimonials

All records have `isPlaceholder: true`. No real names, photos, star
ratings, or review-platform badges.

| ID | Quote (en) | Author label (id) | Service |
|----|-----------|-------------------|---------|
| `t1` | A calm, friendly space where I never felt rushed. My haircut was just what I had in mind. | Pelanggan Contoh A | `hair-styling` |
| `t2` | I came in for a quick nail treatment and left feeling completely refreshed. | Pelanggan Contoh B | `nail-treatment` |
| `t3` | The facial was gentle and relaxing. I am already looking forward to my next visit. | Pelanggan Contoh C | `facial-treatment` |

## 11. Booking

### 11.1 Section copy

| Element | Lang | Copy |
|---------|------|------|
| Eyebrow | en | Booking |
| Heading (H2) | en | Book Your Visit |
| Supporting line | id | Lengkapi formulir berikut untuk mencoba alur pemesanan. Ini hanya demo: tidak ada data yang dikirim. |

### 11.2 Demo disclaimer panel

Placed **before** the form in the source order (above the form on
mobile, in a side column on desktop).

| Element | Lang | Copy |
|---------|------|------|
| Title | id | Formulir demo |
| Item 1 | id | Formulir ini hanya demo. Data Anda tidak dikirim dan tidak disimpan. |
| Item 2 | id | Tidak ada janji temu yang dibuat atau dikonfirmasi. |
| Item 3 | id | Pilihan jam hanyalah contoh, bukan ketersediaan nyata. |
| Item 4 | id | Harga layanan adalah contoh dan belum diverifikasi. |

### 11.3 Form fields and time slots

| Field | Label (id) | Placeholder / default option (id) | Helper text (id) |
|-------|-----------|-----------------------------------|------------------|
| `customerName` | Nama lengkap (wajib) | Masukkan nama lengkap Anda | — |
| `phone` | Nomor telepon (wajib) | Contoh: 0812 3456 7890 | Format yang diterima: 08…, +62…, atau 62… |
| `service` | Layanan (wajib) | Pilih layanan | — |
| `bookingDate` | Tanggal (wajib) | — | Pilih hari ini atau tanggal mendatang. |
| `bookingTime` | Jam (contoh) (wajib) | Pilih contoh jam | Jam hanya contoh, bukan ketersediaan nyata. |
| `notes` | Catatan (opsional) | Tulis catatan tambahan jika ada | Counter: "{n}/300 karakter" |

-   Service options show the English service `name` from §7.2, with
    `lang="en"` on each `<option>`.
-   **Sample time slots** (value = label), 11 slots, hourly:
    `09:00`, `10:00`, `11:00`, `12:00`, `13:00`, `14:00`, `15:00`,
    `16:00`, `17:00`, `18:00`, `19:00`.
-   Buttons (id): submit **Kirim Permintaan (Demo)**; reset **Isi
    Formulir Lagi**.

### 11.4 Validation messages

| Key | Message (id) |
|-----|--------------|
| `summary` | Mohon periksa kembali {count} isian di bawah ini. |
| `name.required` | Mohon isi nama lengkap Anda. |
| `phone.required` | Mohon isi nomor telepon Anda. |
| `phone.invalid` | Mohon masukkan nomor telepon seluler yang valid, misalnya 0812 3456 7890. |
| `phone.extraZero` | Setelah +62 atau 62, mohon tulis nomor tanpa angka 0 di depannya, misalnya +62 812 3456 7890. |
| `service.required` | Mohon pilih layanan. |
| `date.required` | Mohon pilih tanggal kunjungan. |
| `date.past` | Mohon pilih tanggal hari ini atau tanggal mendatang. |
| `time.required` | Mohon pilih contoh jam. |
| `notes.tooLong` | Catatan maksimal 300 karakter. |

### 11.5 Success panel

| Element | Lang | Copy |
|---------|------|------|
| Heading | id | Isian Anda sudah sesuai |
| Body | id | Ini hanya demo: data Anda tidak dikirim atau disimpan, dan janji temu Anda belum dikonfirmasi. |
| Reset button | id | Isi Formulir Lagi |

The success copy must never say "Booking confirmed" or equivalent.

## 12. Contact

| Element | Lang | Copy |
|---------|------|------|
| Eyebrow | en | Contact |
| Heading (H2) | en | Get in Touch |
| Body | id | Detail kontak dan lokasi akan ditambahkan di sini. |

No address, hours, or map content. Placeholder contact channels
(WhatsApp, Instagram, Email) are rendered from `copy.contact.channels`;
the navbar/footer link stays enabled for launch prep and switches to
verified details at real launch.

## 13. Footer

| Element | Lang | Copy |
|---------|------|------|
| Wordmark | — | Pixie Cantik |
| Positioning line | en | A modern, welcoming beauty studio for hair, nail, and skin care. |
| Links | en | About, Services, Gallery, Book Now |
| Copyright | id | © {tahun berjalan} Pixie Cantik (merek fiktif) |
| Demo notice | id | Situs ini hanya prototipe demo. Pixie Cantik adalah merek fiktif; layanan, harga, statistik, dan testimoni hanyalah contoh. Foto adalah foto stok sebagai ilustrasi. |

No social links; a placeholder WhatsApp contact line is rendered in the
footer (see the Footer implementation) pending verified details.

## 14. Sample-content markers

Pattern definition and visual style: 02 §9. Wording:

| Where | Variant | Text (id) |
|-------|---------|-----------|
| Hero statistics | Asterisk + footnote | `* Angka contoh untuk keperluan demo, bukan data nyata.` |
| Services | Section note | **Contoh:** harga di bawah ini hanya contoh dan belum diverifikasi. |
| Why Choose | Section note | **Contoh:** pernyataan di bawah ini masih draf dan belum diverifikasi. |
| Gallery | Section note | **Contoh:** foto berikut adalah foto stok sebagai ilustrasi, bukan foto studio atau staf yang sebenarnya. |
| Testimonials | Section note | **Contoh:** testimoni berikut adalah data sampel, bukan ulasan pelanggan yang sebenarnya. |
| Testimonial cards | Card tag | Contoh testimoni |
| Booking | Demo panel | See §11.2 |
| Footer | Notice line | See §13 |

## 15. Content integrity register

| Content | Status | Marker | Before public launch |
|---------|--------|--------|----------------------|
| 5+ years, 2K+ clients, 4.9 rating | Placeholder | Asterisk + footnote | Replace with substantiated figures or remove |
| Service names, descriptions, prices | Draft | Section note (Services) | Verify the list, descriptions, durations, and prices |
| Benefit statements | Draft claims | Section note (Why Choose) | Confirm they are true |
| Testimonials | Sample | Section note + card tag | Replace with genuine, permitted reviews or remove |
| Photos | Stock illustration | Section note (Gallery) + footer notice | Replace with final photography; re-check licenses |
| Booking time slots | Sample | Label "Jam (contoh)" + helper text | Replace with real availability rules |
| Contact details | Placeholder channels supplied | Neutral text + placeholder channels; footer placeholder WhatsApp | Replace with verified details; re-enable the Contact link |
