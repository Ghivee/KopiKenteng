# Kopi Kenteng

The website of Kopi Kenteng, a local coffee brand. It shows the product catalogue, promos, testimonials, a blog and an FAQ, and has an admin area for managing them. A chat endpoint answers visitors through an LLM served by Groq.

[Bahasa Indonesia](README.id.md)

## What it does

- Public pages: home, blog, FAQ, privacy policy, terms and conditions, a sitemap and robots file.
- Content stored in Postgres through Prisma: `Product`, `Promo`, `Testimonial`, `SiteSettings` and `AdminUser`.
- An admin area protected by a JWT login.
- A chat API route (`src/app/api/chat`) built on the Vercel AI SDK, calling Groq's OpenAI-compatible endpoint.
- `seed.js` and `data/legacy-products.json` load the product data from the earlier site.

`legacy/vite-version/` is the earlier React and Vite site, merged from the former Kopi Kenteng web repository with its history.

## Tech stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui, Prisma with PostgreSQL, Supabase, Vercel AI SDK.

## Getting started

```bash
npm install
cp .env.example .env     # fill in the values below
npm run db:push
node seed.js             # optional, loads legacy products
npm run dev
```

### Environment variables

`DATABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASS`, `JWT_SECRET`, `GROQ_API_KEY`.

## Project structure

```
src/app/              pages and API routes (admin, api/chat, api/data, blog, faq, ...)
prisma/schema.prisma  data models
data/                 legacy product data
legacy/vite-version/  the earlier Vite site
```
