// Semua isi halaman yang bisa diubah dari admin (menu Konten dan tampilan). Nilai di sini dipakai
// sampai pemilik menyimpan perubahan; yang disimpan menimpa nilai ini.
export const KONTEN_BAWAAN = {
  meta: {
    judul: "Kopi Kenteng | Kopi Arabica, Robusta, dan Natural Banjarnegara",
    deskripsi: "Kopi Arabica, Robusta, dan Natural asal Banjarnegara. Lihat harga dan pesan lewat WhatsApp.",
  },
  tema: { emas: "#c2955c", emasMuda: "#e6bd85", cokelat: "#2b1708" },
  tampil: { keunggulan: true, cerita: true, karakter: true, katalog: true, testimoni: true, kontak: true },
  urutan: ["keunggulan", "cerita", "karakter", "katalog", "testimoni", "kontak"],
  pembuka: {
    kicker: "Banjarnegara, Jawa Tengah",
    judul: "Kopi dari Banjarnegara,",
    sorot: "dikemas rumahan.",
    isi: "Pilih Arabica, Robusta, atau Natural. Tanya stok dan pesan langsung lewat WhatsApp.",
    tombolUtama: "Lihat Kopi",
    tombolKedua: "Hubungi Kami",
    gambar: "/images/produk/robusta-depan.jpg",
    gambarKedua: "/images/produk/arabika-depan.jpg",
  },
  keunggulan: {
    butir: [
      { judul: "Asal Banjarnegara", isi: "Biji kopi dari Banjarnegara, Jawa Tengah." },
      { judul: "Produk rumahan", isi: "Dikemas sendiri dalam kemasan kecil, berlabel PIRT." },
      { judul: "Pesan langsung", isi: "Tanya stok dan harga lewat WhatsApp, bayar dengan transfer." },
    ],
  },
  cerita: {
    kicker: "Tentang Kami",
    judul: "Kopi Kenteng",
    isi: "Kopi Kenteng adalah usaha kopi rumahan dari Banjarnegara. Kami menjual kopi Arabica dan Robusta dalam kemasan kecil, serta biji Natural. Cerita lengkap pemilik bisa diisi dari menu Konten di admin.",
    kutipan: "",
    oleh: "",
    gambar: "/images/produk/robusta-belakang.jpg",
  },
  karakter: {
    judul: "Kenali Kopi Anda",
    isi: "Perbandingan Robusta dan Arabica: kandungan biji mentah dan ciri rasa yang umum.",
    // Kisaran umum biji kopi mentah dari rujukan di bawah, bukan hasil uji laboratorium produk Kopi Kenteng.
    catatan: "Persen berat kering biji mentah. Angkanya kisaran umum jenis kopi, berbeda menurut asal dan varietas, dan bukan hasil uji produk kami. Proses sangrai mengubah sebagian kandungan.",
    sumber: [{ nama: "The Chemical Composition of Coffee Beans, specialtycoffee.id", url: "https://specialtycoffee.id/articles/the-chemical-composition-of-coffee-beans/" }],
    jenis: [
      {
        nama: "Robusta", judul: "Robusta",
        isi: "Umumnya berkarakter kuat dan tebal, dengan nuansa earthy dan cokelat hitam. Sering dipakai untuk kopi susu dan espresso.",
        gambar: "/images/produk/robusta-depan.jpg",
        ukuran: [{ label: "Kafein", min: 2.0, maks: 2.5 }, { label: "Lemak", min: 7, maks: 10 }, { label: "Sukrosa (gula)", min: 3, maks: 7 }, { label: "Asam klorogenat", min: 7, maks: 14.4 }],
      },
      {
        nama: "Arabica", judul: "Arabica",
        isi: "Umumnya lebih halus dengan keasaman cerah dan aroma floral atau buah. Banyak dipilih untuk seduh manual.",
        gambar: "/images/produk/arabika-depan.jpg",
        ukuran: [{ label: "Kafein", min: 1.0, maks: 1.5 }, { label: "Lemak", min: 15, maks: 17 }, { label: "Sukrosa (gula)", min: 5, maks: 9 }, { label: "Asam klorogenat", min: 4, maks: 8.4 }],
      },
    ],
  },
  katalog: { kicker: "Katalog", judul: "Pilih kopi Anda", isi: "Harga dan stok mengikuti data terbaru. Pesan lewat WhatsApp." },
  testimoni: { kicker: "Testimoni", judul: "Kata Mereka", kosong: "Testimoni akan ditampilkan di sini." },
  kontak: { kicker: "Kontak", judul: "Hubungi Kami", peta: "https://maps.app.goo.gl/CQx1vkLC66iJLccg6", cariPeta: "Banjarnegara, Jawa Tengah" },
  faq: {
    judul: "Pertanyaan Umum",
    butir: [
      { tanya: "Apakah biji kopi selalu fresh roast?", jawab: "Ya, kami melakukan roasting dalam batch kecil secara rutin untuk memastikan Anda selalu mendapatkan kopi yang fresh (tidak lebih dari 2 minggu setelah roasting)." },
      { tanya: "Bagaimana cara menyeduh kopi yang ideal?", jawab: "Setiap pesanan dilengkapi dengan panduan dasar penyeduhan. Untuk filter (V60), rasio umum kami adalah 1:15 dengan air suhu 90-93°C." },
      { tanya: "Apakah melayani pengiriman ke luar kota atau pulau?", jawab: "Tentu. Kami melayani pengiriman ke seluruh Indonesia menggunakan berbagai opsi ekspedisi." },
      { tanya: "Apakah Kopi Kenteng membuka sistem dropship atau reseller?", jawab: "Untuk saat ini Anda dapat menghubungi admin kami di WhatsApp untuk mendiskusikan peluang kerja sama." },
    ],
  },
  footer: { isi: "Kopi Arabica, Robusta, dan Natural dari Banjarnegara.", penutup: "Banjarnegara, Jawa Tengah." },
  asisten: {
    aktif: true,
    nama: "Asisten AI Kenteng",
    sapaan: "Halo, saya asisten AI Kopi Kenteng. Tanyakan pilihan kopi, cara seduh, atau cara memesan.",
    pertanyaan: ["Kopi mana yang cocok untuk kopi susu?", "Apa bedanya Robusta dan Arabica?", "Cara memesan?", "Cara seduh V60?"],
    pengetahuan: "Robusta: umumnya kuat dan tebal, cocok untuk kopi susu atau espresso. Kafein biji mentah sekitar 2,0 sampai 2,5 persen.\nArabica: umumnya lebih halus, fruity atau floral, cocok untuk seduh manual. Kafein biji mentah sekitar 1,0 sampai 1,5 persen.\nPengiriman ke seluruh Indonesia.",
  },
};
export type Konten = typeof KONTEN_BAWAAN;

const WARNA = /^#[0-9a-fA-F]{6}$/;
const ALAMAT = /^(https:\/\/|\/(?!\/))[^\s"'<>]*$/;
const KUNCI_ALAMAT = new Set(["gambar", "gambarKedua", "peta", "url"]);

/* Menyusun isi dari nilai tersimpan: hanya kunci yang dikenal dan bertipe sama dengan bawaan yang dipakai. */
function susun(contoh: any, nilai: any, kunci: string): any {
  if (Array.isArray(contoh)) {
    if (!Array.isArray(nilai)) return structuredClone(contoh);
    // Pecahan seperti 2.5 harus tetap angka; pola diambil dari butir pertama.
    const pola = contoh[0];
    const hasil = nilai.slice(0, 20).map((v) => (typeof pola === "string" ? susun("", v, kunci) : susun(kosongkan(pola), v, kunci)));
    return typeof pola === "string" ? hasil.filter(Boolean) : hasil;
  }
  if (contoh && typeof contoh === "object") {
    const o: any = {};
    for (const k of Object.keys(contoh)) o[k] = susun(contoh[k], nilai?.[k], k);
    return o;
  }
  if (typeof nilai !== typeof contoh) return contoh;
  if (typeof nilai === "number") return Number.isFinite(nilai) ? Math.min(100, Math.max(0, Math.round(nilai * 10) / 10)) : contoh;
  if (typeof nilai === "string") {
    const v = nilai.slice(0, 3000);
    if (WARNA.test(contoh)) return WARNA.test(v) ? v : contoh;
    if (KUNCI_ALAMAT.has(kunci)) return v === "" || ALAMAT.test(v) ? v : contoh;
    return v;
  }
  return nilai;
}
function kosongkan(pola: any): any {
  if (Array.isArray(pola)) return pola.length ? [kosongkan(pola[0])] : [];
  if (pola && typeof pola === "object") return Object.fromEntries(Object.entries(pola).map(([k, v]) => [k, kosongkan(v)]));
  return typeof pola === "number" ? 0 : typeof pola === "boolean" ? false : "";
}

export function rapikanKonten(nilai: unknown): Konten {
  const k = susun(KONTEN_BAWAAN, nilai, "") as Konten;
  // Urutan bagian: hanya id yang dikenal, tanpa ganda, dan yang tertinggal ditambahkan di belakang.
  const sah = KONTEN_BAWAAN.urutan;
  k.urutan = [...new Set([...k.urutan.filter((x) => sah.includes(x)), ...sah])];
  return k;
}
