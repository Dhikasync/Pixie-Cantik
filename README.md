# Pixie-Cantik

Prototipe landing page satu halaman untuk merek salon fiktif **Pixie Cantik**.
Frontend-only: tidak ada backend, database, atau pengiriman data. Seluruh
harga, statistik, dan testimoni adalah contoh dan ditandai di halaman.
Foto adalah stok Pexels yang disimpan lokal sebagai ilustrasi; detail
sumber dan lisensi ada di `ASSETS.md`.

## Menjalankan

```bash
npm install
npm run dev      # server pengembangan
npm run lint     # oxlint
npm test         # Vitest (jalankan dengan TZ=Asia/Jakarta untuk uji WIB)
npm run build    # build produksi ke dist/
npm run preview  # pratinjau build produksi
```

Node 22.12+ atau 24 diperlukan (Vite 8).

## Base path

Secara default situs dibangun untuk root (`/`). Untuk host sub-path seperti
GitHub Pages:

```bash
$env:VITE_BASE_PATH='/pixie-cantik/'; npm run build
```

Semua URL aset (gambar, font, favicon) mengikuti base path ini.

## Struktur

- `src/data/` — seluruh copy dan data konten (sumber: dokumen `06`).
- `src/components/layout/` — Navbar dan Footer.
- `src/components/sections/` — bagian-bagian halaman.
- `src/components/ui/` — komponen kecil yang dipakai bersama.
- `src/utils/` — validasi booking murni, util tanggal lokal, dan tesnya.

Dokumen perencanaan ada di `.opencode/skills/Pixie cantik requirement/`
(01 requirements, 02 design system, 03 wireframe, 04 UI/UX, 05 teknis, 06 copy).

## Sebelum peluncuran nyata

Ganti semua konten contoh dengan data terverifikasi, ganti foto placeholder
dengan foto final + lisensi yang diperiksa ulang, hapus `noindex`, dan
aktifkan tautan Contact bila detail kontak sudah tersedia.
