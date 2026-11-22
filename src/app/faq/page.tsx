import { getSiteSettings } from "../admin/actions";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tanya Jawab (FAQ) - Kopi Kenteng",
  description: "Pertanyaan yang sering diajukan seputar Kopi Kenteng.",
};

export default async function FAQPage() {
  const settings = await getSiteSettings();
  
  const faqs = [
    {
      q: "Apakah biji kopi selalu fresh roast?",
      a: "Ya, kami melakukan roasting dalam batch kecil secara rutin untuk memastikan Anda selalu mendapatkan kopi yang fresh (tidak lebih dari 2 minggu setelah roasting)."
    },
    {
      q: "Bagaimana cara menyeduh kopi yang ideal?",
      a: "Setiap pesanan dilengkapi dengan panduan dasar penyeduhan. Untuk filter (V60), rasio umum kami adalah 1:15 dengan air suhu 90-93°C."
    },
    {
      q: "Apakah melayani pengiriman ke luar kota/pulau?",
      a: "Tentu! Kami melayani pengiriman ke seluruh Indonesia menggunakan berbagai opsi ekspedisi."
    },
    {
      q: "Apakah Kopi Kenteng membuka sistem dropship/reseller?",
      a: "Untuk saat ini Anda dapat menghubungi admin kami di WA untuk mendiskusikan peluang kerjasama lebih lanjut."
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pt-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pb-16">
      <h1 className="text-4xl font-bold font-[family-name:var(--font-poppins)] mb-8">FAQ (Pertanyaan Umum)</h1>
      
      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-muted/30 p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-2">{faq.q}</h3>
            <p className="text-muted-foreground">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
