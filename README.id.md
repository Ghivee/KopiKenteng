# Kopi Kenteng

Situs web Kopi Kenteng, brand kopi lokal. Menampilkan katalog produk, promo, testimoni, blog, dan FAQ, serta punya area admin untuk mengelolanya. Endpoint chat menjawab pengunjung lewat LLM yang dilayani Groq.

[English](README.md)

## Fungsi

- Halaman publik: beranda, blog, FAQ, kebijakan privasi, syarat dan ketentuan, serta berkas sitemap dan robots.
- Konten tersimpan di Postgres lewat Prisma: `Product`, `Promo`, `Testimonial`, `SiteSettings`, dan `AdminUser`.
- Area admin yang dilindungi login berbasis JWT.
- Rute API chat (`src/app/api/chat`) berbasis Vercel AI SDK, memanggil endpoint Groq yang kompatibel dengan OpenAI.
- `seed.js` dan `data/legacy-products.json` memuat data produk dari situs sebelumnya.

`legacy/vite-version/` adalah situs React dan Vite sebelumnya, digabung dari repositori web Kopi Kenteng yang dulu terpisah beserta riwayatnya.

## Teknologi

Next.js, TypeScript, Tailwind CSS, shadcn/ui, Prisma dengan PostgreSQL, Supabase, Vercel AI SDK.

## Menjalankan

```bash
npm install
cp .env.example .env     # isi nilai di bawah
npm run db:push
node seed.js             # opsional, memuat produk lama
npm run dev
```

### Variabel lingkungan

`DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASS`, `JWT_SECRET`, `GROQ_API_KEY`.

## Struktur

```
src/app/              halaman dan rute API (admin, api/chat, api/data, blog, faq, ...)
prisma/schema.prisma  model data
data/                 data produk lama
legacy/vite-version/  situs Vite sebelumnya
```
