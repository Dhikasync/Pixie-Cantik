import { assetPath } from '../utils/assets'

/** All copy from 06 — the single source of truth. */
export const copy = {
  skipLink: 'Lewati ke konten utama',
  navLabel: 'Navigasi utama',
  footerNavLabel: 'Navigasi footer',
  menuOpen: 'Buka menu',
  menuClose: 'Tutup menu',
  trustStripLabel: 'Layanan dan nilai Pixie Cantik',

  hero: {
    eyebrow: 'Hair · Nails · Skin',
    headline: 'Beauty is an attitude. Make it yours.',
    supporting:
      'Hair, nails, and skin care in a warm, welcoming space. A modern studio where you can relax, refresh, and feel like yourself.',
    primaryCta: 'Book Your Visit',
    secondaryCta: 'Explore Services',
    stats: [
      { value: '5+', label: 'years' },
      { value: '2K+', label: 'clients' },
      { value: '4.9', label: 'rating' },
    ],
    footnote: '* Angka contoh untuk keperluan demo, bukan data nyata.',
    image: {
      src: assetPath('images/hero-salon-interior.webp'),
      alt: 'Interior salon yang hangat dengan cermin, kursi, dan pencahayaan lembut',
      width: 1600,
      height: 1000,
    },
  },

  trustStrip: ['Hair Care', 'Nail Care', 'Skin Care', 'A Welcoming Space'],

  about: {
    eyebrow: 'About Pixie Cantik',
    heading: 'A little care goes a long way.',
    paragraphs: [
      'Pixie Cantik is a modern, welcoming space for hair, nail, and skin-care treatments. We believe self-care should feel simple, comfortable, and unhurried.',
      'Every visit is shaped around you: your style, your routine, and what makes you feel most like yourself. Whether it is a quick trim or a little time to unwind, you are welcome here.',
    ],
    cta: 'Explore Services',
    image: {
      src: assetPath('images/about-salon-detail.webp'),
      alt: 'Detail ruang salon yang tenang dengan material kayu dan kain linen',
      width: 1200,
      height: 900,
    },
  },

  services: {
    eyebrow: 'Our Services',
    heading: 'Thoughtful care, from head to toe.',
    note: 'Contoh: harga di bawah ini hanya contoh dan belum diverifikasi.',
  },

  whyChoose: {
    eyebrow: 'Why Choose Pixie Cantik',
    heading: 'Care that feels personal.',
    note: 'Contoh: pernyataan di bawah ini masih draf dan belum diverifikasi.',
    benefits: [
      {
        id: 'professionals',
        title: 'Experienced Professionals',
        description: 'Skilled stylists and therapists who care about the details.',
        icon: 'Scissors',
      },
      {
        id: 'personalized',
        title: 'Personalized Treatments',
        description: 'Every service is shaped around your needs, preferences, and routine.',
        icon: 'Sparkles',
      },
      {
        id: 'environment',
        title: 'Comfortable Environment',
        description: 'A warm, calm space where you can relax from the moment you arrive.',
        icon: 'Sofa',
      },
    ],
  },

  gallery: {
    eyebrow: 'Gallery',
    heading: 'The look and feel of Pixie Cantik.',
    note: 'Contoh: foto berikut adalah foto stok sebagai ilustrasi, bukan foto studio atau staf yang sebenarnya.',
  },

  testimonials: {
    eyebrow: 'Testimonials',
    heading: 'What guests might say.',
    introduction: 'A preview of how guest stories will appear here.',
    note: 'Contoh: testimoni berikut adalah data sampel, bukan ulasan pelanggan yang sebenarnya.',
    cardTag: 'Contoh testimoni',
  },

  booking: {
    eyebrow: 'Booking',
    heading: 'Book Your Visit',
    supporting:
      'Lengkapi formulir berikut untuk mencoba alur pemesanan. Ini hanya demo: tidak ada data yang dikirim.',
    demo: {
      title: 'Formulir demo',
      items: [
        'Formulir ini hanya demo. Data Anda tidak dikirim dan tidak disimpan.',
        'Tidak ada janji temu yang dibuat atau dikonfirmasi.',
        'Pilihan jam hanyalah contoh, bukan ketersediaan nyata.',
        'Harga layanan adalah contoh dan belum diverifikasi.',
      ],
    },
    fields: {
      customerName: {
        label: 'Nama lengkap (wajib)',
        placeholder: 'Masukkan nama lengkap Anda',
      },
      phone: {
        label: 'Nomor telepon (wajib)',
        placeholder: 'Contoh: 0812 3456 7890',
        helper: 'Format yang diterima: 08…, +62…, atau 62…',
      },
      service: { label: 'Layanan (wajib)', placeholder: 'Pilih layanan' },
      bookingDate: {
        label: 'Tanggal (wajib)',
        helper: 'Pilih hari ini atau tanggal mendatang.',
      },
      bookingTime: {
        label: 'Jam (contoh) (wajib)',
        placeholder: 'Pilih contoh jam',
        helper: 'Jam hanya contoh, bukan ketersediaan nyata.',
      },
      notes: {
        label: 'Catatan (opsional)',
        placeholder: 'Tulis catatan tambahan jika ada',
      },
    },
    submit: 'Kirim Permintaan (Demo)',
    reset: 'Isi Formulir Lagi',
    notesCounter: (count) => `${count}/300 karakter`,
    messages: {
      summary: (count) => `Mohon periksa kembali ${count} isian di bawah ini.`,
      'name.required': 'Mohon isi nama lengkap Anda.',
      'phone.required': 'Mohon isi nomor telepon Anda.',
      'phone.invalid':
        'Mohon masukkan nomor telepon seluler yang valid, misalnya 0812 3456 7890.',
      'phone.extraZero':
        'Setelah +62 atau 62, mohon tulis nomor tanpa angka 0 di depannya, misalnya +62 812 3456 7890.',
      'service.required': 'Mohon pilih layanan.',
      'date.required': 'Mohon pilih tanggal kunjungan.',
      'date.past': 'Mohon pilih tanggal hari ini atau tanggal mendatang.',
      'time.required': 'Mohon pilih contoh jam.',
      'notes.tooLong': 'Catatan maksimal 300 karakter.',
    },
    success: {
      heading: 'Isian Anda sudah sesuai',
      body: 'Ini hanya demo: data Anda tidak dikirim atau disimpan, dan janji temu Anda belum dikonfirmasi.',
    },
  },

  contact: {
    eyebrow: 'Contact',
    heading: 'Get in Touch',
    body: 'Detail kontak dan lokasi akan ditambahkan di sini.',
  },

  footer: {
    positioning: 'A modern, welcoming beauty studio for hair, nail, and skin care.',
    copyright: (year) => `© ${year} Pixie Cantik (merek fiktif)`,
    notice:
      'Situs ini hanya prototipe demo. Pixie Cantik adalah merek fiktif; layanan, harga, statistik, dan testimoni hanyalah contoh. Foto adalah foto stok sebagai ilustrasi.',
  },
}
