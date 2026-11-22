import { getSiteSettings } from "../admin/actions";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi - Kopi Kenteng",
  description: "Kebijakan privasi dan perlindungan data pelanggan Kopi Kenteng.",
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();
  
  return (
    <div className="min-h-screen bg-background flex flex-col pt-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pb-16">
      <h1 className="text-4xl font-bold font-[family-name:var(--font-poppins)] mb-8">Kebijakan Privasi</h1>
      
      <div className="prose prose-stone dark:prose-invert">
        <p>Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}</p>
        
        <h2>1. Pengumpulan Data</h2>
        <p>Kopi Kenteng mengumpulkan informasi yang Anda berikan secara langsung kepada kami saat melakukan pemesanan melalui WhatsApp, seperti nama, alamat pengiriman, dan nomor telepon.</p>
        
        <h2>2. Penggunaan Data</h2>
        <p>Informasi yang dikumpulkan hanya digunakan untuk:</p>
        <ul>
          <li>Memproses dan mengirimkan pesanan Anda.</li>
          <li>Menghubungi Anda terkait status pesanan.</li>
          <li>Memberikan informasi terkait promo atau produk baru (hanya jika Anda bersedia).</li>
        </ul>
        
        <h2>3. Perlindungan Data</h2>
        <p>Kami berkomitmen untuk melindungi data pribadi Anda dan tidak akan membagikan, menjual, atau menyewakan informasi Anda kepada pihak ketiga untuk tujuan pemasaran tanpa izin Anda.</p>
        
        <h2>4. Perubahan Kebijakan</h2>
        <p>Kami mungkin memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan berlaku segera setelah diposting di halaman ini.</p>
        
        <h2>5. Hubungi Kami</h2>
        <p>Jika ada pertanyaan terkait kebijakan privasi ini, silakan hubungi kami di <strong>{settings?.email || "halo@kopikenteng.com"}</strong>.</p>
      </div>
    </div>
  );
}
