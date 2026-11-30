import { Metadata } from "next";
import { getSiteSettings } from "../admin/actions";
import HalamanTeks from "@/components/halaman-teks";
import { infoToko } from "@/lib/toko";

export const revalidate = 0;
export const metadata: Metadata = { title: "Kebijakan privasi | Kopi Kenteng", description: "Data apa yang dipakai Kopi Kenteng saat Anda memesan." };

export default async function PrivacyPolicyPage() {
  const toko = infoToko(await getSiteSettings());
  return (
    <HalamanTeks judul="Kebijakan privasi" toko={toko} bagian={[
      { judul: "Data yang diterima", isi: <p>Saat memesan lewat WhatsApp, Anda memberikan nama, alamat pengiriman, dan nomor telepon.</p> },
      { judul: "Kegunaannya", isi: <p>Untuk memproses dan mengirim pesanan, mengabari status pesanan, dan memberi info promo bila Anda bersedia.</p> },
      { judul: "Pihak lain", isi: <p>Data tidak dijual atau disewakan. Nama, alamat, dan nomor telepon diteruskan ke jasa kirim hanya untuk mengantar pesanan.</p> },
      { judul: "Tanya jawab otomatis", isi: <p>Bila fitur tanya jawab di situs aktif, pertanyaan yang Anda ketik diproses layanan AI pihak ketiga (Groq). Jangan tulis data pribadi di sana.</p> },
      { judul: "Catatan kunjungan", isi: <p>Situs mencatat halaman yang dibuka, tombol pesan yang ditekan, jenis perangkat, kota perkiraan, dan situs asal, tanpa alamat IP dan tanpa cookie pelacak. Catatan dihapus setelah 90 hari.</p> },
      { judul: "Pertanyaan", isi: <p>Hubungi {toko.email}.</p> },
    ]} />
  );
}
