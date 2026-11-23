# Kopi Kenteng

The website for Kopi Kenteng, a local coffee brand. Beyond a static catalogue, it carries the parts a small coffee shop actually needs to run its online presence day to day: promos it can update itself, testimonials, a blog, an FAQ, and an admin area so none of that requires editing code every time something changes. A chat endpoint answers visitor questions through an LLM, so a common question gets a fast answer even outside business hours.

[Baca dalam Bahasa Indonesia di bawah](#bahasa-indonesia)

## What it does

- **Public pages**: home, blog, FAQ, a privacy policy, terms and conditions, plus a sitemap and robots file for search engines.
- **Content stored in Postgres through Prisma**: `Product`, `Promo`, `Testimonial` and `SiteSettings` are all editable without touching code, and `AdminUser` holds the login accounts that can edit them.
- **Admin area** protected by a JWT-based login, separate from the public site.
- **A chat API route** (`src/app/api/chat`) built on the Vercel AI SDK, calling Groq's OpenAI-compatible endpoint, so visitor questions about the menu, hours or location get an answer without a human needing to be online.
- **Legacy data migration**: `seed.js` and `data/legacy-products.json` load the product catalogue over from the site's earlier version, so the product history was not lost when the site was rebuilt on Next.js.

`legacy/vite-version/` is that earlier React and Vite site, merged into this repository together with its own commit history, rather than being discarded when the Next.js version replaced it.

## Tech stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui, Prisma with PostgreSQL, Supabase, the Vercel AI SDK for the chat feature.

## Getting started

```bash
npm install
cp .env.example .env     # fill in the values below
npm run db:push
node seed.js             # optional: loads the legacy product catalogue
npm run dev
```

### Environment variables

`DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASS`, `JWT_SECRET`, `GROQ_API_KEY`.

## Project structure

```
src/app/              pages and API routes (admin, api/chat, api/data, blog, faq, ...)
prisma/schema.prisma  the data models
data/                 the legacy product data used by seed.js
legacy/vite-version/  the site's earlier Vite-based version, with its own history
```

---

## Bahasa Indonesia

Situs web untuk Kopi Kenteng, brand kopi lokal. Di luar katalog statis, situs ini membawa bagian-bagian yang benar-benar dibutuhkan kedai kopi kecil untuk menjalankan kehadiran online-nya sehari-hari: promo yang bisa diperbarui sendiri, testimoni, blog, dan FAQ, serta area admin sehingga semua itu tidak perlu mengubah kode setiap kali ada yang berubah. Endpoint chat menjawab pertanyaan pengunjung lewat LLM, sehingga pertanyaan umum tetap dijawab cepat meskipun di luar jam operasional.

### Fungsi

- **Halaman publik**: beranda, blog, FAQ, kebijakan privasi, syarat dan ketentuan, serta berkas sitemap dan robots untuk mesin pencari.
- **Konten tersimpan di Postgres lewat Prisma**: `Product`, `Promo`, `Testimonial`, dan `SiteSettings` semuanya bisa diedit tanpa menyentuh kode, dan `AdminUser` menyimpan akun login yang bisa mengeditnya.
- **Area admin** dilindungi login berbasis JWT, terpisah dari situs publik.
- **Rute API chat** (`src/app/api/chat`) berbasis Vercel AI SDK, memanggil endpoint Groq yang kompatibel OpenAI, sehingga pertanyaan pengunjung soal menu, jam buka, atau lokasi tetap terjawab tanpa perlu ada manusia yang online.
- **Migrasi data lama**: `seed.js` dan `data/legacy-products.json` memuat katalog produk dari versi situs sebelumnya, sehingga riwayat produk tidak hilang saat situs dibangun ulang di Next.js.

`legacy/vite-version/` adalah situs React dan Vite sebelumnya itu, digabung ke repositori ini beserta riwayat commit-nya sendiri, bukan dibuang saat versi Next.js menggantikannya.

### Teknologi

Next.js, TypeScript, Tailwind CSS, shadcn/ui, Prisma dengan PostgreSQL, Supabase, Vercel AI SDK untuk fitur chat.

### Menjalankan

```bash
npm install
cp .env.example .env     # isi nilai di bawah
npm run db:push
node seed.js             # opsional: memuat katalog produk lama
npm run dev
```

### Variabel lingkungan

`DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASS`, `JWT_SECRET`, `GROQ_API_KEY`.

### Struktur

```
src/app/              halaman dan rute API (admin, api/chat, api/data, blog, faq, ...)
prisma/schema.prisma  model data
data/                 data produk lama yang dipakai seed.js
legacy/vite-version/  versi situs berbasis Vite sebelumnya, dengan riwayatnya sendiri
```
