# Implementation Plan — Kopi Kenteng Website

Dokumen ini berisi rencana implementasi lengkap untuk menyempurnakan website **Kopi Kenteng** (static site: HTML + CSS + Vanilla JS, repo `Ghivee/kopikenteng`). Disusun berdasarkan audit project dan diskusi keputusan dengan owner. Setiap task ditulis spesifik (file, lokasi, spesifikasi teknis) agar bisa dieksekusi langsung oleh coding agent tanpa perlu klarifikasi ulang, kecuali pada bagian yang memang ditandai butuh input manual.

## Struktur Project Saat Ini

```
Kopi Kenteng/
├── index.html        # Landing page (Hero, Brand Story, Katalog, Testimoni)
├── product.html       # Halaman detail produk (diisi dinamis oleh product.js)
├── style.css           # Semua styling, pakai CSS custom properties (design tokens) di :root
├── theme.js            # Toggle light/dark mode (sudah ada, jangan diubah strukturnya)
├── index.js             # Animasi fade-in saat scroll
├── product.js           # Data produk (hardcoded) + render carousel
└── assets/
    ├── Logo-circle.svg  # Favicon (base64 PNG dibungkus SVG, 1.3MB — bermasalah, lihat Phase 3)
    ├── Logo.png          # Tidak terpakai di mana pun
    ├── arabica-2.png     # Sebenarnya JPEG, salah ekstensi
    ├── arabica-3.png
    ├── robusta-2.png
    └── robusta-3.png
```

Catatan penting buat agent: semua warna di project ini SUDAH pakai CSS custom property (`--color-primary`, `--color-on-surface`, dst) yang didefinisikan di `:root` dan di-override di `:root[data-theme="dark"]`. **Jangan hardcode warna baru** — selalu pakai variable yang sudah ada supaya otomatis kompatibel dengan dark mode. Font yang sudah di-load: `EB Garamond` (headline), `Manrope` (body/label), `Montserrat` (logo only). Icon pakai Material Symbols Outlined (`<span class="material-symbols-outlined">nama_icon</span>`).

---

## ⚠️ Pertanyaan & Keputusan yang Perlu Dijawab Dulu

Beberapa task di bawah butuh data nyata yang cuma owner yang tahu. Isi dulu sebelum agent menjalankan task terkait, atau biarkan agent pakai placeholder yang jelas (`[ISI_DI_SINI]`) supaya mudah dicari-ganti nanti.

1. **Domain produksi final** (untuk canonical URL, sitemap.xml, robots.txt, Open Graph `url`). Contoh placeholder: `https://kopikenteng.vercel.app`.
2. **Alamat fisik / lokasi usaha** dan **jam operasional** — dibutuhkan untuk section Kontak & Lokasi (Phase 5) dan schema LocalBusiness (Phase 4).
3. **Email kontak resmi** — dibutuhkan untuk Privacy Policy dan footer.
4. **Link sosial media** (Instagram/Facebook/TikTok kalau ada) — untuk footer dan `sameAs` di schema markup.
5. **Google Analytics 4 Measurement ID** — kalau mau dipasang sekarang (Phase 4). Kalau belum punya akun, skip task ini dulu.
6. **Keputusan Elfsight** (Phase 5): (a) tetap pakai versi gratis dengan watermark "Powered by Elfsight", (b) upgrade ke plan berbayar untuk hapus watermark, atau (c) ganti ke testimoni custom yang di-hardcode (tanpa script pihak ketiga). **Rekomendasi: opsi (c)**, karena CSS untuk testimonial card custom (`.testimonial-card`, `.testimonial-card__quote`, dst) sudah ada di `style.css` tapi belum dipakai sejak proyek pindah ke widget Elfsight — tinggal diaktifkan lagi.
7. **Footer link "Sourcing" dan "Brewing Guide"** (link lama yang sekarang `#`): direkomendasikan **dihapus** dan diganti dengan link ke halaman/section baru yang relevan (lihat Phase 2) daripada dipertahankan sebagai dead link.

---

jawaban owner(saya)
1. domain: (https://kopikenteng.vercel.app)
2. analisis dari https://maps.app.goo.gl/UWshwxEpiBC2E5Ys8 , tambahkan juga mengenai orderan juga bisa whatsapp (https://wa.me/6281559649530?text=Halo%2C%20saya%20mau%20order%20kopi)
3. email: [ghifariahmad212@gmail.com]
4. instagram: @kopikenteng
5. skip
6. opsi (a)
7. hapus saja, ganti ke link faq dan syarat & ketentuan

## Urutan Eksekusi yang Disarankan

1. **Phase 1** — Halaman Kebijakan Baru *(fondasi untuk Phase 2)*
2. **Phase 2** — Navigasi (Burger Menu + Footer)
3. **Phase 3** — Performa & Aset *(independen, bisa paralel)*
4. **Phase 4** — SEO & Visibilitas *(independen, tapi sitemap butuh Phase 1 selesai)*
5. **Phase 7** — Cleanup & Hal Kecil *(independen, makin cepat makin baik biar nggak numpuk)*
6. **Phase 5** — Kontak & Kepercayaan *(sebagian butuh jawaban dari section pertanyaan di atas)*
7. **Phase 6** — Skalabilitas Data Produk *(opsional, paling akhir — refactor, bukan fitur baru)*

---

## Phase 1 — Halaman Kebijakan Baru

File baru: `privacy-policy.html`, `syarat-ketentuan.html`, `faq.html`

- [ ] Buat 3 file di atas dengan struktur header & footer yang identik dengan `index.html`/`product.html` (reuse `style.css` dan `theme.js`, termasuk inline anti-flash script di `<head>`).
- [ ] Tambah class CSS baru di `style.css`, misal `.policy-page`, khusus untuk halaman teks panjang: `max-width` nyaman untuk dibaca (~`42rem`–`48rem`), `line-height` lega, heading `h1`/`h2`/`h3` tetap pakai `var(--font-headline)` agar konsisten dengan section lain.
- [ ] **Privacy Policy** minimal mencakup: data apa yang dikumpulkan (nama & nomor WhatsApp dari chat pemesanan — situs ini tidak punya form/akun jadi datanya minim), bagaimana data dipakai, pihak ketiga yang terlibat (WhatsApp, dan widget testimoni pihak ketiga kalau opsi (a)/(b) dipilih di Phase 5), cara user minta data diralat/dihapus, kontak penanggung jawab data (pakai email dari pertanyaan di atas).
- [ ] **Syarat & Ketentuan** minimal mencakup: cara pemesanan (lewat WhatsApp), metode pembayaran, **kebijakan pengiriman** (ini menggantikan footer link "Shipping" yang lama — taruh sebagai section dengan `id="pengiriman"` biar bisa di-anchor), kebijakan pembatalan/komplain produk, hak cipta konten website, hukum yang berlaku (Indonesia).
- [ ] **FAQ**: format Q&A sederhana (boleh accordion atau list biasa), starter questions yang disarankan: cara order, metode pembayaran, estimasi waktu respon WhatsApp, minimum order, langkah kalau kopi yang diterima tidak sesuai, apakah bisa request giling halus/kasar atau request roast level. Tambahkan markup `FAQPage` schema (lihat Phase 4) langsung di file ini.
- [ ] Update footer di `index.html` dan `product.html`: ganti 4 link lama (`Sourcing`, `Brewing Guide`, `Privacy`, `Shipping`) menjadi: `Tentang Kami` (anchor ke section brand-story di homepage), `FAQ` → `faq.html`, `Syarat & Ketentuan` → `syarat-ketentuan.html`, `Privacy Policy` → `privacy-policy.html`. Footer juga harus ditambahkan di 3 halaman baru ini (gunakan footer yang sama).

---

## Phase 2 — Navigasi (Burger Menu + Footer)

- [ ] Bangun struktur **nav drawer** yang slide-in dari kiri (sesuai posisi tombol burger): elemen overlay (gelap transparan, klik = tutup drawer) + panel drawer.
- [ ] Isi drawer, urutan dari atas: link anchor ke section **Beranda**, **Tentang Kami** (brand-story), **Katalog**, **Testimoni** — kalau dibuka dari `product.html`/halaman kebijakan, link-link ini mengarah balik ke `index.html#section-id`; tombol CTA **"Pesan via WhatsApp"**; info kontak ringkas (jam operasional + nomor WA, teks statis di bagian bawah drawer); lalu link ke 3 halaman baru: **Privacy Policy**, **Syarat & Ketentuan**, **FAQ**.
- [ ] Buat file baru `nav.js` (ikuti pola `theme.js`: IIFE, `DOMContentLoaded`, tanpa dependency eksternal) untuk menangani: buka/tutup drawer saat tombol burger diklik, tutup saat overlay diklik / tombol Escape ditekan / salah satu link drawer diklik, lock scroll `<body>` selagi drawer terbuka, dan update `aria-expanded` pada tombol burger + `aria-hidden` pada panel drawer untuk aksesibilitas.
- [ ] Tambah CSS component baru di `style.css`: `.nav-drawer`, `.nav-drawer__overlay`, `.nav-drawer__panel`, `.nav-drawer__link`, `.nav-drawer__contact`. Animasi transform `translateX` untuk slide-in/out. **Semua warna wajib pakai CSS variable yang sudah ada**, jangan hardcode, supaya otomatis menyesuaikan light/dark mode.
- [ ] Pasang `<script src="nav.js"></script>` di SEMUA halaman (`index.html`, `product.html`, dan 3 halaman kebijakan baru), sejajar dengan `theme.js`.
- [ ] Tambah `id` attribute pada section yang belum punya target anchor (`brand-story`, dst — `katalog` sudah ada lewat `id="katalog"`, `testimonials` perlu ditambah).

---

## Phase 3 — Performa & Aset

- [ ] Rename `arabica-2.png` → `arabica-2.jpg`, `arabica-3.png` → `arabica-3.jpg`, `robusta-2.png` → `robusta-2.jpg`, `robusta-3.png` → `robusta-3.jpg` (file-file ini secara konten memang JPEG, bukan PNG). Update semua reference path di `product.js`.
- [ ] Kompres & resize ke-4 file produk tersebut ke dimensi tampil aktual (kartu carousel detail produk: rasio 4:5, cukup ~800×1000px), target ukuran final di bawah ~150KB/file. Generate juga versi `.webp` dan tampilkan lewat `<picture>` dengan fallback JPEG.
- [ ] Download gambar yang masih nempel ke `lh3.googleusercontent.com/aida-public/...` (hero background di `index.html` + 1 foto utama tiap produk di `index.html` dan `product.js`), optimasi, simpan permanen di `assets/`, lalu update semua reference-nya. Ini wajib karena URL eksternal itu bersifat sementara dan bisa putus kapan saja.
- [ ] Ganti favicon: `assets/Logo-circle.svg` (1.3MB, isinya PNG base64 dibungkus SVG) diganti dengan set favicon yang proporsional — export beberapa ukuran kecil: `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png` (180×180), `icon-192.png` & `icon-512.png` (untuk PWA di Phase 7). Update `<link rel="icon">` di semua halaman.
- [ ] Tambah attribute `loading="lazy"` plus `width`/`height` eksplisit pada semua `<img>` yang berada di bawah fold (kartu katalog, slide carousel) untuk mencegah layout shift.
- [ ] Ganti cara load Google Fonts: hapus 3 baris `@import` di `style.css`, ganti dengan `<link rel="preconnect" href="https://fonts.googleapis.com">`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`, dan satu `<link rel="stylesheet">` gabungan ketiga font family di `<head>` semua halaman (lebih cepat karena tidak render-blocking seperti `@import`).
- [ ] Hapus `assets/Logo.png` — tidak direferensikan di file manapun.

---

## Phase 4 — SEO & Visibilitas

- [ ] Tambah `<meta name="description">` unik per halaman (beda kalimat untuk `index.html`, `product.html` per produk — generate dinamis lewat `product.js`, dan masing-masing halaman kebijakan).
- [ ] Tambah Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:locale` = `id_ID`) dan Twitter Card tags (`twitter:card` = `summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`) di semua halaman.
- [ ] Tambah `<link rel="canonical">` di tiap halaman menggunakan domain final dari section pertanyaan di atas.
- [ ] Tambah JSON-LD structured data:
  - `Organization`/`LocalBusiness` di `index.html` (pakai alamat & jam operasional dari section pertanyaan).
  - `Product` di `product.html`, di-generate dinamis oleh `product.js` berdasarkan produk yang sedang tampil (`name`, `image`, `description`, `offers.price`, `offers.priceCurrency` = `IDR`).
  - `FAQPage` di `faq.html`, isinya sinkron dengan daftar pertanyaan yang ditulis di Phase 1.
- [ ] Buat `robots.txt` di root — allow semua, arahkan ke `sitemap.xml`.
- [ ] Buat `sitemap.xml` berisi semua URL: `index.html`, `product.html?id=arabica`, `product.html?id=robusta`, `privacy-policy.html`, `syarat-ketentuan.html`, `faq.html`.
- [ ] Pasang Google Analytics 4 (`gtag.js`) di semua halaman — butuh Measurement ID dari section pertanyaan. Skip task ini kalau ID belum tersedia.
- [ ] Tambah `<meta name="theme-color">` mengikuti warna brand (`--color-primary` saat light, surface dark saat dark mode — bisa pakai 2 tag dengan attribute `media="(prefers-color-scheme: ...)"`).

---

## Phase 5 — Kontak & Kepercayaan

- [ ] Tambah section baru **"Kontak & Lokasi"** di `index.html`, ditempatkan antara section Testimoni dan Footer. Isi: alamat, jam operasional, nomor WhatsApp/telepon (pakai data dari section pertanyaan di atas — jangan deploy dengan data placeholder).
- [ ] Kalau alamat sudah final, embed Google Maps lewat `<iframe>` di section ini (opsional tapi direkomendasikan untuk kepercayaan pembeli).
- [ ] Eksekusi keputusan Elfsight dari section pertanyaan di atas. Kalau pilih opsi **(c) testimoni custom**: hapus `<script src="https://elfsightcdn.com/platform.js">` dan div `elfsight-app-...` dari `index.html`, lalu render ulang grid testimoni statis memakai class `.testimonial-card`/`.testimonial-card__quote`/`.testimonial-card__author` yang sudah ada di `style.css` (saat ini unused/dead code), dengan data dari file baru `testimonials.json` agar mudah diupdate tanpa edit HTML.

---

## Phase 6 — Skalabilitas Data Produk *(opsional, lowest priority)*

- [ ] Pindahkan object `products` yang hardcoded di `product.js` ke file baru `products.json`.
- [ ] Refactor kartu katalog di `index.html` (saat ini static HTML per produk) agar di-generate lewat JavaScript dari `products.json` yang sama — supaya `index.html` dan `product.html` selalu sinkron, tidak ada duplikasi data yang berisiko beda sendiri-sendiri saat diupdate.
- [ ] Catatan untuk masa depan (bukan blocker sekarang): kalau koleksi varian kopi sudah lebih dari ~10 produk, pertimbangkan sumber data yang lebih ramah non-teknis (Google Sheet sebagai API, atau headless CMS ringan) supaya update harga/stok tidak perlu sentuh kode.

---

## Phase 7 — Cleanup & Hal Kecil

- [ ] Tambah file `.gitattributes` berisi `* text=auto eol=lf`, lalu jalankan `git add --renormalize .` sekali untuk menyamakan line ending semua file (saat ini campuran CRLF/LF yang membuat git diff berantakan).
- [ ] Buat `manifest.json` (pakai icon hasil Phase 3): `name`, `short_name`, `icons` (192px & 512px), `start_url`, `display: "standalone"`, `theme_color`, `background_color` mengikuti palet brand. Tambah `<link rel="manifest" href="manifest.json">` di semua halaman.

---

## Definition of Done

- [ ] Semua 7 phase di atas selesai (atau di-skip secara sadar dengan alasan tercatat, khususnya yang butuh input dari section pertanyaan).
- [ ] Tidak ada lagi link `href="#"` yang dead di footer maupun drawer navigasi.
- [ ] Light/dark mode tetap konsisten di semua halaman baru (pakai CSS variable yang sudah ada, bukan warna hardcode baru).
- [ ] Semua gambar di bawah ~150KB, tidak ada lagi dependency ke `lh3.googleusercontent.com`.
- [ ] `index.html`, `product.html`, dan 3 halaman kebijakan baru lolos cek dasar Lighthouse (Performance, SEO, Accessibility, Best Practices) tanpa error kritis.
