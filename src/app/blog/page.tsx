import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Jurnal Kopi - Kopi Kenteng",
  description: "Edukasi, cerita, dan panduan seputar kopi dari Kopi Kenteng.",
};

export default function BlogPage() {
  const articles = [
    {
      id: 1,
      title: "Mengenal Perbedaan Arabica dan Robusta",
      excerpt: "Memahami karakteristik rasa, tingkat kafein, dan cara penyeduhan yang tepat untuk kedua jenis kopi populer ini.",
      date: "12 Aug 2026",
      readTime: "3 min read"
    },
    {
      id: 2,
      title: "Panduan Seduh V60 untuk Pemula",
      excerpt: "Cara mudah dan praktis menyeduh kopi filter V60 di rumah agar rasanya tidak terlalu pahit atau asam.",
      date: "15 Aug 2026",
      readTime: "5 min read"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pt-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] mb-4">Jurnal Kopi</h1>
        <p className="text-xl text-muted-foreground">Edukasi, cerita, dan inspirasi seputar dunia kopi.</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        {articles.map(article => (
          <div key={article.id} className="group cursor-pointer border rounded-2xl overflow-hidden hover:border-kopi-gold/50 transition-colors bg-card flex flex-col">
            <div className="h-48 bg-muted/50 flex items-center justify-center">
              <span className="text-muted-foreground italic">Gambar Artikel</span>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center text-sm text-muted-foreground gap-4 mb-3">
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-poppins)] mb-3 group-hover:text-kopi-gold transition-colors">{article.title}</h2>
              <p className="text-muted-foreground mb-6 flex-1 line-clamp-3">{article.excerpt}</p>
              <div className="flex items-center text-kopi-gold font-semibold gap-2">
                Baca Selengkapnya <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
