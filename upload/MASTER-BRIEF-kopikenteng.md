# MASTER BRIEF — Website Kopi Kenteng
*Dokumen ini lengkap dan berdiri sendiri. Baca dari atas ke bawah, jangan asumsikan konteks lain di luar dokumen ini.*

---

## 1. PROFIL BISNIS

**Nama brand:** Kopi Kenteng
**Produk:** Biji kopi premium (Arabica & Robusta) asal Nusantara
**Lokasi:** Banjarnegara, Jawa Tengah, Indonesia
**Skala bisnis:** Brand lokal kecil — jangkauan pasar saat ini satu kota + jaringan kenalan/personal. BUKAN chain nasional atau brand korporat besar.
**Channel penjualan utama:** WhatsApp (chat langsung), belum ada e-commerce/app
**Jam operasional:** Senin–Minggu, 09.00–17.00 WIB
**Kontak resmi:**
- WhatsApp: +62 815-5964-9530
- Instagram: instagram.com/kopikenteng
- Email: ghifariahmad212@gmail.com

**Domain saat ini:** https://kopikenteng.vercel.app/
**Hosting:** Vercel
**Tagline existing:** "Kemurnian Biji Kopi Pilihan, Langsung di Genggaman Anda"

⚠️ **Implikasi penting dari skala bisnis ini:**
- Jangan bikin elemen yang terkesan korporat besar (klaim sertifikasi yang gak dimiliki, angka penjualan dikarang, fitur loyalty/membership kompleks).
- Trust dibangun lewat kejujuran & kedekatan lokal, bukan gaya brand nasional.
- Semua keputusan teknis harus proporsional untuk solo-maintainer, bukan tim besar.

---

## 2. TUJUAN PROYEK

Revamp/lengkapi website Kopi Kenteng yang sudah ada (bukan bikin dari nol secara repo — repo & deploy sudah jalan) supaya:
1. Terlihat lebih premium & profesional, tanpa kehilangan rasa "lokal/artisanal" yang otentik.
2. Mengarahkan pengunjung untuk chat WhatsApp (ini adalah satu-satunya konversi yang dikejar — TIDAK ada checkout/cart di web ini).
3. Punya konten lengkap (katalog produk, testimoni, trust section) yang saat ini masih kosong.

**Referensi inspirasi:** kopikenangan.com — tapi HANYA untuk pola struktur/UX. Visual, skala klaim, dan identitas brand harus 100% berbeda dan sesuai konteks Kopi Kenteng. Jangan menyalin warna, nama promo, atau gaya korporat mereka.

---

## 3. TECH STACK (WAJIB DIIKUTI)

- **HTML5 + CSS3 + Vanilla JavaScript** — TIDAK migrasi ke React/Vue/Next.js. Stack ini sudah berjalan dan harus dipertahankan supaya tetap mudah di-maintain solo.
- **Tidak ada library/framework animasi berat** (no AOS, no Framer Motion, no GSAP penuh). Pakai `IntersectionObserver` native + CSS transition untuk efek scroll-reveal.
- **Font:** Google Fonts — Poppins atau Montserrat untuk heading, Inter atau Plus Jakarta Sans untuk body. Load hanya font-weight yang benar-benar dipakai.
- **Icon:** situs sudah pakai Material Symbols (terlihat dari penamaan ikon: `dark_mode`, `location_on`, `schedule`, `forum`, `chat`, `photo_camera`, `mail`) — lanjutkan konsistensi ini, jangan ganti sistem ikon di tengah jalan.
- **Data konten** (produk, testimoni, promo) disimpan di file JSON terpisah, di-fetch via JS — BUKAN hardcode di HTML. Tujuannya supaya owner bisa update konten tanpa edit kode.
- **Hosting:** tetap Vercel, deploy otomatis dari GitHub.
- **Dark/light mode:** sudah ada dengan localStorage persistence — JANGAN dihapus atau direset, pertahankan dan pastikan semua section baru juga support dark mode.

⚠️ **Sebelum menambah warna/style baru:** cek dulu CSS custom properties (`:root` variables) yang sudah ada di file CSS utama project. Gunakan token yang sudah ada. Kalau butuh token baru, tambahkan sebagai CSS variable, JANGAN hardcode hex color langsung di elemen manapun.

---

## 4. SITEMAP

**Sudah ada (pertahankan & lengkapi):**
- `index.html` — halaman utama, berisi semua section (lihat poin 6)
- `faq.html`
- `syarat-ketentuan.html`
- `privacy-policy.html`

**Belum ada, opsional ditambahkan (prioritas rendah, lihat poin 12):**
- Halaman/section "Jurnal Kopi" (blog ringan untuk SEO & storytelling)

---

## 5. DESIGN SYSTEM

### Warna
- Background utama: `#faf5ee` (off-white/cream) — ini sudah jadi `theme-color` resmi situs, **pertahankan sebagai identitas**.
- Primer: cokelat dark-roast pekat (gunakan token CSS yang sudah ada kalau tersedia, jangan bikin baru sembarangan)
- Aksen: emas/krem hangat
- Mode gelap: pastikan kontras teks tetap nyaman dibaca, jangan sekadar invert warna

❌ **Jangan pakai palet pink/cream ala Kopi Kenangan** — itu identitas kompetitor.

### Tipografi
- Heading: Poppins/Montserrat, bold
- Body: Inter/Plus Jakarta Sans, regular
- Pastikan line-height nyaman untuk paragraf panjang (brand story, jurnal kopi)

### Layout & Breakpoint
- Mobile-first. Breakpoint: 375px (mobile), 768px (tablet), 1024px (desktop), 1440px (large desktop)
- Mayoritas pengunjung diasumsikan buka via HP — prioritaskan pengalaman mobile.
- Container max-width konsisten di semua section.

### Animasi
- Scroll-reveal ringan: elemen fade-up saat masuk viewport, pakai `IntersectionObserver` + CSS `transition` (`opacity`, `transform: translateY`)
- Hover effect ringan di tombol & product card (shadow + transform kecil), CSS murni, tanpa JS tambahan.

---

## 6. SPESIFIKASI HALAMAN UTAMA (index.html)

### A. Navbar
**Status:** sudah ada, perlu ditingkatkan
- Logo: `assets/header.png`
- Menu utama: Beranda, Tentang Kami (`#brand-story`), Katalog (`#katalog`), Testimoni (`#testimonials`)
- Menu sekunder: FAQ, Syarat & Ketentuan, Privacy Policy
- CTA tombol: "Pesan via WhatsApp" → `https://wa.me/6281559649530?text=Halo, saya mau order kopi`
- Toggle dark/light mode — pertahankan fungsi yang sudah ada
- **Tambahan baru:** navbar sticky, transparan saat di posisi atas, berubah solid saat di-scroll ke bawah

### B. Hero Section
**Status:** sudah ada, copy sudah bagus — PERTAHANKAN teks ini:
- Headline: "Kemurnian Biji Kopi Pilihan, *Langsung di Genggaman Anda*"
- Subtext: "Menghadirkan pengalaman ngopi otentik dengan biji kopi terbaik Nusantara. Dipanggang dengan dedikasi tinggi untuk secangkir kesempurnaan."
- CTA existing: "Lihat Varian Kopi" → scroll ke `#katalog`
- Background: `assets/hero-bg.jpg`

**Tambahan:**
- CTA kedua: "Pesan via WA" dengan warna paling kontras, sejajar dengan CTA pertama
- TIDAK perlu slider/carousel — satu hero kuat sudah cukup untuk skala bisnis ini

### C. Trust Section — **BARU, BELUM ADA DI SITE**
Buat section baru berisi 3 kartu kredibilitas dengan ikon minimalis. Copy ini contoh, sesuaikan dengan owner kalau ada detail lebih spesifik:
1. "100% Biji Kopi Banjarnegara" — sumber lokal jelas
2. "Disangrai Manual, Fresh per Batch" — proses roasting teliti
3. "Dipercaya Pelanggan Sekitar Kita" — link ke section testimoni

❌ Jangan tulis klaim sertifikasi (Halal MUI, ISO, dll) kecuali memang benar-benar dimiliki bisnis ini.

### D. Brand Story / "Dedikasi Kami"
**Status:** sudah ada teksnya, REUSE, jangan diganti:
> Eyebrow: "Filosofi Kami"
> Heading: "Dedikasi Kami"
> Body: "Di Kopi Kenteng, kami percaya bahwa setiap cangkir kopi bercerita. Dari dataran tinggi yang sejuk hingga proses roasting yang teliti, kami menjaga warisan rasa untuk memastikan Anda menikmati kekayaan kopi Indonesia seutuhnya. Kesederhanaan yang dibalut dengan kehangatan premium."

**Tambahan:**
- Ubah layout jadi 2 kolom: teks di satu sisi, foto asli (proses roasting/kebun/owner) di sisi lain — BUKAN stock photo generik
- Tambah quote block dari owner Kopi Kenteng — **kalimat ini harus diisi owner asli, AI/programmer jangan mengarang kutipan**

### E. Katalog Produk / "Koleksi Terpilih"
**Status:** heading & subheading sudah ada, tapi **konten produk masih KOSONG** — ini prioritas tertinggi untuk diisi.
- Heading existing: "Koleksi Terpilih"
- Subheading existing: "Varian biji kopi unggulan untuk setiap selera."

**Spec product card:**
- Foto produk (porsi besar, ~60% kartu)
- Nama produk
- Tasting notes singkat (1 kalimat: profil rasa)
- Harga
- Berat kemasan
- Badge "Best Seller"/"Baru" — HANYA kalau memang relevan, jangan ditempel ke semua produk
- Tombol "Pesan" → langsung buka WA dengan teks ter-isi otomatis: `wa.me/6281559649530?text=Halo Kopi Kenteng, saya mau pesan [Nama Produk]`

**Data source:** `products.json` (lihat skema di poin 9)

🛑 **PENTING:** AI/programmer **TIDAK BOLEH mengarang nama produk, harga, atau tasting notes**. Section ini harus dibuat strukturnya (HTML/CSS/JS + skema JSON), tapi data asli produk wajib diminta ke owner Kopi Kenteng sebelum publish. Kalau belum ada data, gunakan 1 placeholder yang jelas ditandai "[CONTOH — ganti dengan data asli]".

### F. Promo Section — opsional, baru
- Banner promo sederhana, data dari `promo.json`, hanya tampil kalau ada campaign aktif
- Isi promo harus program yang benar-benar berlaku (jangan tulis "gratis ongkir" dsb kalau belum tentu ada)

### G. Testimoni / "Apa Kata Mereka"
**Status:** heading sudah ada, **konten masih KOSONG**.
- Tampilkan testimoni pelanggan ASLI (nama, area, isi testimoni singkat, rating bintang HANYA jika memang ada rating nyata)
- Layout: card grid atau carousel sederhana (CSS murni, tanpa library)
- Data source: `testimonials.json` (lihat skema di poin 9)

🛑 Sama seperti katalog — jangan generate testimoni fiktif. Buat strukturnya saja, minta data asli ke owner.

### H. Kontak / "Hubungi Kami"
**Status:** sudah lengkap, REUSE data ini, jangan diubah kecuali memang berubah:
- Alamat: Banjarnegara, Jawa Tengah
- Jam Operasional: Senin–Minggu, 09.00–17.00 WIB
- WhatsApp: +62 815-5964-9530
- Google Maps embed sudah ada di kode — cek validitas embed src saat development

### I. Footer
**Status:** sudah ada, REUSE struktur:
- Logo Kopi Kenteng
- Nav: Tentang Kami, FAQ, Syarat & Ketentuan, Privacy Policy
- Instagram: instagram.com/kopikenteng
- Email: ghifariahmad212@gmail.com
- Copyright text existing: "© 2024 Kopi Kenteng. Cultivating Excellence." — **update tahun jadi dinamis** via JS (`new Date().getFullYear()`) supaya tidak perlu update manual tiap tahun

### J. Floating WhatsApp Button — **BARU**
- `position: fixed`, pojok kanan bawah
- Tampil terus di mobile maupun desktop saat scroll
- Link sama dengan CTA WA lainnya

---

## 7. HALAMAN LAIN (FAQ, Syarat & Ketentuan, Privacy Policy)

Sudah ada dan berfungsi. Yang perlu dicek/dilengkapi:
- Pastikan tiap halaman punya `meta description` dan `og:image` unik (saat ini kemungkinan hanya index.html yang lengkap meta tag-nya)
- Konsisten pakai navbar & footer yang sama dengan index.html
- Konsisten support dark/light mode

---

## 8. JURNAL KOPI (opsional, prioritas rendah)

Section/halaman blog ringan, 2–3 artikel awal:
- Proses roasting kopi
- Cara seduh manual di rumah
- Cerita asal kopi Banjarnegara

Tujuan: SEO organik jangka panjang + storytelling tambahan. Bukan prioritas di tahap awal.

---

## 9. SKEMA DATA (JSON)

### `products.json`
```json
[
  {
    "id": "arabica-banjarnegara-01",
    "name": "[CONTOH — ganti dengan nama produk asli]",
    "category": "Arabica",
    "tastingNotes": "[CONTOH — profil rasa singkat]",
    "price": 0,
    "weightGram": 200,
    "image": "assets/products/[nama-file].jpg",
    "badge": null,
    "available": true
  }
]
```

### `testimonials.json`
```json
[
  {
    "name": "[Nama pelanggan asli]",
    "area": "[Kota/area]",
    "quote": "[Isi testimoni asli]",
    "rating": null
  }
]
```

### `promo.json`
```json
{
  "active": false,
  "title": "",
  "description": "",
  "validUntil": null
}
```

---

## 10. SEO CHECKLIST

- [ ] Setiap halaman (`index.html`, `faq.html`, `syarat-ketentuan.html`, `privacy-policy.html`) punya `<title>` dan `meta description` unik
- [ ] `og:image` valid di semua halaman (gunakan gambar representatif per halaman)
- [ ] Alt text deskriptif di semua gambar (foto produk, foto proses, hero)
- [ ] Struktur heading hierarkis (`h1` sekali per halaman, `h2`/`h3` untuk section)
- [ ] URL bersih dan konsisten

---

## 11. PERFORMA & AKSESIBILITAS

- Semua gambar di-lazy-load (`loading="lazy"`) dan dikompresi sebelum upload
- Tidak menambah dependency/library JS berat baru
- Kontras warna teks vs background memenuhi standar keterbacaan (terutama di dark mode)
- Tombol & link punya area klik yang cukup besar untuk mobile (min. 44x44px)
- Website tetap cepat dibuka di koneksi mobile biasa

---

## 12. YANG HARUS DIHINDARI

- ❌ Migrasi ke React/Next.js atau framework lain
- ❌ Library animasi berat (AOS, Framer Motion, GSAP penuh)
- ❌ Mengarang data: produk, harga, testimoni, rating, sertifikasi, jumlah pelanggan
- ❌ Meniru identitas visual Kopi Kenangan (warna, nama promo, istilah mereka)
- ❌ Fitur VIP/membership/loyalty point — belum relevan tanpa sistem backend & basis pelanggan besar
- ❌ Slider hero kompleks — tidak perlu untuk skala bisnis ini
- ❌ Menghapus/mengubah fungsi dark mode yang sudah ada

---

## 13. URUTAN PENGERJAAN (BUILD ORDER)

**Fase 1 — Konten Inti (prioritas tertinggi):**
1. Buat skema `products.json` + render katalog produk dengan tombol WA prefilled (data asli dari owner)
2. Buat skema `testimonials.json` + render section testimoni (data asli dari owner)
3. Floating WhatsApp button

**Fase 2 — Trust & Polish:**
4. Trust section (3 kartu kredibilitas)
5. Layout ulang Brand Story (2 kolom + quote block)
6. Footer: copyright tahun dinamis

**Fase 3 — Nice to have:**
7. Sticky navbar + scroll-reveal animasi ringan
8. Promo banner (data-driven)
9. Jurnal Kopi (2–3 artikel)
10. Lengkapi meta tag halaman FAQ/S&K/Privacy Policy

---

## 14. DATA YANG WAJIB DIMINTA KE OWNER SEBELUM PUBLISH

AI/programmer **tidak boleh mengisi sendiri** poin-poin berikut — harus dikonfirmasi/diisi oleh pemilik Kopi Kenteng:
- [ ] Daftar lengkap produk: nama, kategori, harga, berat, tasting notes, foto
- [ ] Testimoni pelanggan asli (nama, area, isi, rating jika ada)
- [ ] Quote/kutipan dari owner untuk brand story
- [ ] Foto asli proses roasting/kebun/owner (bukan stock photo)
- [ ] Detail promo aktif (jika ada)
- [ ] Konfirmasi 3 poin trust section (apakah copy contoh di poin 6.C sudah sesuai fakta)

---

## 15. KRITERIA PENERIMAAN (ACCEPTANCE CRITERIA)

1. Tidak ada data/klaim fiktif di mana pun di website
2. Performa tetap cepat — tidak ada library berat baru ditambahkan
3. Responsive sempurna di mobile (375px ke atas), tablet, dan desktop
4. Dark/light mode tetap berfungsi di semua section lama maupun baru
5. Semua tombol "Pesan" mengarah ke WhatsApp dengan teks pre-filled yang sesuai konteks
6. Kode modular dan terorganisir per file (HTML/CSS/JS terpisah, data di JSON), mudah di-maintain solo
7. Semua section baru (Trust, Katalog terisi, Testimoni terisi, Floating WA) terintegrasi mulus dengan desain existing, bukan terasa seperti "ditempel"
