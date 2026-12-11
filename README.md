# Portofolio V2

Portfolio pribadi berbasis React dan Vite. Antarmuka mendukung bahasa Inggris dan Indonesia, dengan bahasa Inggris sebagai pilihan awal.

## Menjalankan proyek

```bash
npm install
npm run dev
```

## Perintah

- `npm run dev` menjalankan server pengembangan.
- `npm run lint` memeriksa kualitas kode dengan Oxlint.
- `npm run build` membuat build produksi ke folder `dist`.
- `npm run preview` melihat build produksi secara lokal.

## Struktur proyek

```text
src/
├── App.jsx
├── components/          # Komponen layout dan UI bersama
├── context/              # Provider dan konteks React
├── data/                 # Konten terjemahan dan preset warna
├── hooks/                # Custom React hooks
├── pages/                # Halaman detail project
├── sections/             # Bagian halaman portfolio
└── styles/               # CSS per komponen/section
```

File di `public/` mencakup gambar profil, gambar project, video Contact, CV, `robots.txt`, dan `sitemap.xml`. Metadata mencakup canonical URL, Open Graph, Twitter Cards, dan Person JSON-LD untuk `rzkm.my.id`; judul, deskripsi, serta canonical halaman detail project diperbarui sesuai route aktif.
