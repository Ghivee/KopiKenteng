import { Metadata } from "next";
import { getSiteSettings } from "../admin/actions";
import HalamanTeks from "@/components/halaman-teks";
import { infoToko } from "@/lib/toko";

export const revalidate = 0;
export const metadata: Metadata = { title: "Syarat dan ketentuan | Kopi Kenteng", description: "Ketentuan pemesanan, pembayaran, dan pengiriman Kopi Kenteng." };

export default async function TermsPage() {
  const toko = infoToko(await getSiteSettings());
  return (
    <HalamanTeks judul="Syarat dan ketentuan" toko={toko} bagian={[
      { judul: "Umum", isi: <p>Dengan memesan di Kopi Kenteng, Anda menyetujui ketentuan di halaman ini.</p> },
      { judul: "Produk dan harga", isi: <><p>Harga dapat berubah. Harga yang berlaku adalah yang dikonfirmasi admin saat Anda memesan.</p><p>Pesanan dapat dibatalkan bila stok habis. Warna dan kemasan bisa sedikit berbeda dari foto.</p></> },
      { judul: "Pemesanan dan pembayaran", isi: <p>Pemesanan lewat WhatsApp {toko.phone}. Pembayaran lewat transfer ke rekening yang diberitahukan admin.</p> },
      { judul: "Pengiriman", isi: <><p>Ongkos kirim ditanggung pembeli, kecuali ada promo bebas ongkir.</p><p>Kerusakan akibat kelalaian jasa kirim di luar tanggung jawab Kopi Kenteng.</p></> },
      { judul: "Pertanyaan", isi: <p>Hubungi {toko.email}.</p> },
    ]} />
  );
}
