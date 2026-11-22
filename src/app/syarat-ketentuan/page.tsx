import { getSiteSettings } from "../admin/actions";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan - Kopi Kenteng",
  description: "Syarat dan ketentuan pembelian serta penggunaan layanan Kopi Kenteng.",
};

export default async function TermsPage() {
  const settings = await getSiteSettings();
  
  return (
    <div className="min-h-screen bg-background flex flex-col pt-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pb-16">
      <h1 className="text-4xl font-bold font-[family-name:var(--font-poppins)] mb-8">Syarat & Ketentuan</h1>
      
      <div className="prose prose-stone dark:prose-invert">
        <p>Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}</p>
        
        <h2>1. Informasi Umum</h2>
        <p>Dengan mengakses dan melakukan pemesanan di Kopi Kenteng, Anda setuju untuk terikat dengan Syarat dan Ketentuan berikut.</p>
        
        <h2>2. Produk dan Harga</h2>
        <ul>
          <li>Harga yang tertera dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya.</li>
          <li>Ketersediaan produk bergantung pada stok yang ada. Kami berhak membatalkan pesanan jika stok tidak tersedia.</li>
          <li>Gambar produk di website adalah ilustrasi, warna dan kemasan aktual mungkin sedikit berbeda.</li>
        </ul>
        
        <h2>3. Pemesanan dan Pembayaran</h2>
        <p>Pemesanan dilakukan melalui WhatsApp resmi kami di nomor <strong>{settings?.phone || "+62 815-5964-9530"}</strong>. Pembayaran dilakukan melalui transfer bank yang akan diinformasikan oleh admin kami.</p>
        
        <h2>4. Pengiriman</h2>
        <ul>
          <li>Pesanan akan diproses pada hari kerja (Senin - Sabtu).</li>
          <li>Biaya pengiriman ditanggung oleh pembeli, kecuali ada promo bebas ongkir.</li>
          <li>Kerusakan barang akibat kelalaian pihak ekspedisi berada di luar tanggung jawab Kopi Kenteng. Namun kami akan mengemas dengan standar keamanan tertinggi.</li>
        </ul>
        
        <h2>5. Kontak</h2>
        <p>Jika ada pertanyaan lebih lanjut, silakan hubungi kami di <strong>{settings?.email || "halo@kopikenteng.com"}</strong>.</p>
      </div>
    </div>
  );
}
