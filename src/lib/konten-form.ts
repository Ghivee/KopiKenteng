// Susunan formulir menu Konten dan tampilan.
export type Isian =
  | { kunci: string; label: string; jenis?: "teks" | "area" | "gambar" | "warna" | "angka" | "centang"; bantuan?: string }
  | { kunci: string; label: string; jenis: "daftar"; satuan: string; isi: Isian[] }
  | { kunci: string; label: string; jenis: "baris"; satuan: string; bantuan?: string };

export const FORMULIR: { id: string; judul: string; ket: string; isian: Isian[] }[] = [
  { id: "pembuka", judul: "Pembuka", ket: "Layar pertama yang dilihat pengunjung.", isian: [
    { kunci: "kicker", label: "Tulisan kecil di atas judul" }, { kunci: "judul", label: "Judul, bagian putih" }, { kunci: "sorot", label: "Judul, bagian berwarna" },
    { kunci: "isi", label: "Kalimat pendukung", jenis: "area" }, { kunci: "tombolUtama", label: "Tombol utama" }, { kunci: "tombolKedua", label: "Tombol kedua" },
    { kunci: "gambar", label: "Foto utama", jenis: "gambar" }, { kunci: "gambarKedua", label: "Foto kedua", jenis: "gambar" }] },
  { id: "keunggulan", judul: "Keunggulan", ket: "Kotak bernomor di bawah pembuka.", isian: [
    { kunci: "butir", label: "Butir", jenis: "daftar", satuan: "butir", isi: [{ kunci: "judul", label: "Judul" }, { kunci: "isi", label: "Keterangan", jenis: "area" }] }] },
  { id: "cerita", judul: "Cerita", ket: "Filosofi dan kutipan pemilik.", isian: [
    { kunci: "kicker", label: "Tulisan kecil" }, { kunci: "judul", label: "Judul" }, { kunci: "isi", label: "Cerita", jenis: "area" },
    { kunci: "kutipan", label: "Kutipan", jenis: "area" }, { kunci: "oleh", label: "Nama pengutip" }, { kunci: "gambar", label: "Foto", jenis: "gambar" }] },
  { id: "karakter", judul: "Kenali kopi", ket: "Perbandingan karakter dengan batang rentang. Isi angka hanya bila ada sumbernya.", isian: [
    { kunci: "judul", label: "Judul" }, { kunci: "isi", label: "Keterangan", jenis: "area" }, { kunci: "catatan", label: "Catatan di bawah grafik", jenis: "area" },
    { kunci: "sumber", label: "Sumber data", jenis: "daftar", satuan: "sumber", isi: [{ kunci: "nama", label: "Nama sumber" }, { kunci: "url", label: "Tautan" }] },
    { kunci: "jenis", label: "Jenis kopi", jenis: "daftar", satuan: "jenis", isi: [
      { kunci: "nama", label: "Nama di tombol" }, { kunci: "judul", label: "Judul" }, { kunci: "isi", label: "Keterangan", jenis: "area" }, { kunci: "gambar", label: "Foto", jenis: "gambar" },
      { kunci: "ukuran", label: "Kandungan (persen)", jenis: "daftar", satuan: "kandungan", isi: [{ kunci: "label", label: "Nama" }, { kunci: "min", label: "Dari", jenis: "angka" }, { kunci: "maks", label: "Sampai", jenis: "angka" }] }] }] },
  { id: "katalog", judul: "Judul katalog", ket: "Daftar produknya diatur di menu Produk.", isian: [{ kunci: "kicker", label: "Tulisan kecil" }, { kunci: "judul", label: "Judul" }, { kunci: "isi", label: "Keterangan", jenis: "area" }] },
  { id: "testimoni", judul: "Judul testimoni", ket: "Isi testimoni diatur di menu Testimoni.", isian: [{ kunci: "kicker", label: "Tulisan kecil" }, { kunci: "judul", label: "Judul" }, { kunci: "kosong", label: "Tulisan saat belum ada testimoni" }] },
  { id: "kontak", judul: "Kontak dan peta", ket: "Nomor dan alamat diatur di menu Info toko.", isian: [
    { kunci: "kicker", label: "Tulisan kecil" }, { kunci: "judul", label: "Judul" }, { kunci: "cariPeta", label: "Tempat yang ditampilkan di peta" }, { kunci: "peta", label: "Tautan Google Maps" }] },
  { id: "faq", judul: "FAQ", ket: "Halaman /faq.", isian: [
    { kunci: "judul", label: "Judul" }, { kunci: "butir", label: "Pertanyaan", jenis: "daftar", satuan: "pertanyaan", isi: [{ kunci: "tanya", label: "Pertanyaan" }, { kunci: "jawab", label: "Jawaban", jenis: "area" }] }] },
  { id: "asisten", judul: "Asisten AI", ket: "Tombol tanya di pojok situs.", isian: [
    { kunci: "aktif", label: "Tampilkan asisten", jenis: "centang" }, { kunci: "nama", label: "Nama asisten" }, { kunci: "sapaan", label: "Sapaan pertama", jenis: "area" },
    { kunci: "pertanyaan", label: "Pertanyaan contoh", jenis: "baris", satuan: "pertanyaan" },
    { kunci: "pengetahuan", label: "Pengetahuan tambahan", jenis: "area", bantuan: "Fakta tentang toko yang boleh dipakai asisten. Produk dan harga sudah otomatis ikut." }] },
  { id: "footer", judul: "Bagian bawah", ket: "Footer situs.", isian: [{ kunci: "isi", label: "Keterangan singkat", jenis: "area" }, { kunci: "penutup", label: "Kalimat penutup" }] },
  { id: "tema", judul: "Warna", ket: "Warna merek di seluruh situs.", isian: [{ kunci: "emas", label: "Emas", jenis: "warna" }, { kunci: "emasMuda", label: "Emas muda", jenis: "warna" }, { kunci: "cokelat", label: "Cokelat tua", jenis: "warna" }] },
  { id: "meta", judul: "Judul di Google", ket: "Judul tab dan ringkasan pencarian.", isian: [{ kunci: "judul", label: "Judul halaman" }, { kunci: "deskripsi", label: "Ringkasan", jenis: "area" }] },
];
export const NAMA_BAGIAN: Record<string, string> = { keunggulan: "Keunggulan", cerita: "Cerita", karakter: "Kenali kopi", katalog: "Katalog", testimoni: "Testimoni", kontak: "Kontak" };
