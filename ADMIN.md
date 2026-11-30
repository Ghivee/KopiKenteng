# Petunjuk admin Kopi Kenteng

Alamat admin: https://kopikenteng.vercel.app/admin

## 1. Siapkan sekali saja

### a. Database (Supabase)

1. Masuk ke supabase.com dan buka proyek Kopi Kenteng.
2. Buka **SQL Editor**, jalankan cek ini. Perintah ini hanya membaca.

```sql
with perlu(t, kolom) as (values
 ('AdminUser','id password createdAt updatedAt'),
 ('Product','id name category tastingNotes price weightGram image badge available createdAt updatedAt'),
 ('Testimonial','id name area quote rating createdAt updatedAt'),
 ('Promo','id active title description validUntil createdAt updatedAt'),
 ('SiteSettings','id phone email address hours instagram storyQuote updatedAt'))
select t as tabel, k as kurang from perlu, unnest(string_to_array(kolom,' ')) k
where not exists (select 1 from information_schema.columns c
  where c.table_schema='public' and c.table_name=t and c.column_name=k)
union all
select 'storage', 'bucket images' where not exists (select 1 from storage.buckets where id='images');
```

- Hasil kosong: database sudah lengkap.
- Ada tabel yang kurang: di komputer, isi `.env` dengan `DATABASE_URL` dan `DIRECT_URL`, lalu jalankan `npx prisma db push`. Bila Prisma memperingatkan ada data yang akan hilang, **batalkan** dan minta bantuan.
- `bucket images` kurang: buka **Storage > New bucket**, nama `images`, aktifkan **Public bucket**.

3. Tutup akses lewat kunci publik (aplikasi tidak terpengaruh):

```sql
alter table "AdminUser" enable row level security;
alter table "Product" enable row level security;
alter table "Testimonial" enable row level security;
alter table "Promo" enable row level security;
alter table "SiteSettings" enable row level security;
```

### b. Variabel di Vercel

Vercel > proyek **kopi-kenteng** > **Settings > Environment Variables** (lingkungan Production).

| Nama | Ambil dari |
|---|---|
| `DATABASE_URL` | Supabase, tombol **Connect**, pilih **Transaction pooler** (port 6543). Tambahkan `?pgbouncer=true` di ujungnya. |
| `DIRECT_URL` | Tombol yang sama, pilih **Session pooler** (port 5432). |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase, **Project Settings > API**, Project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase, **Project Settings > API Keys**, kunci `service_role`. Rahasia: jangan dibagikan. |
| `ADMIN_PASS` | Kata sandi admin buatan Anda. Pakai yang panjang. |
| `JWT_SECRET` | Teks acak minimal 16 karakter. Di Mac: `openssl rand -base64 32`. |
| `GROQ_API_KEY` (atau `PLACES_API_KEY`) | Boleh dikosongkan. Dari console.groq.com; bila diisi, tombol **Tanya** muncul di situs. |

`[YOUR-PASSWORD]` pada alamat database diganti kata sandi database. Karakter seperti `@` atau `#` di kata sandi harus di-encode (`%40`, `%23`).

Setelah semua diisi: **Deployments**, menu titik tiga pada deploy teratas, **Redeploy**.

### Tabel riwayat

Tabel `KontenSitus`, `Riwayat`, dan `Kunjungan` dibuat otomatis saat pertama dipakai. Tidak ada SQL yang perlu dijalankan.

### c. Isi awal

Setelah database tersambung, situs menampilkan isi database. Bila daftar produk kosong, masukkan produk lewat menu **Produk**.

## 2. Pemakaian sehari-hari

1. Buka https://kopikenteng.vercel.app/admin dan masukkan kata sandi. Sesi berlaku satu hari sejak halaman admin terakhir dibuka.
2. **Konten dan tampilan**: teks, foto, warna, susunan halaman, FAQ, dan asisten AI. Lihat pratinjau, lalu **Pasang ke situs**.
3. **Pengunjung**: kunjungan, tombol pesan, dan pertanyaan ke asisten (90 hari), bisa diunduh.
4. **Riwayat**: semua perubahan dan log masuk; perubahan bisa **dipulihkan**.
5. **Produk**: tambah, ubah, hapus, atau tandai stok habis.
6. **Promo**: isi, centang tayangkan, simpan. Hilangkan centang bila selesai.
7. **Testimoni**: hanya ucapan pembeli asli.
8. **Info toko**: nomor WhatsApp, jam buka, alamat, Instagram, email.
9. Tekan **Keluar** bila memakai perangkat orang lain.

Halaman **Bantuan** di admin berisi langkah saat ada masalah.
