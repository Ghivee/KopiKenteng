import Link from "next/link";
import { getProducts, getTestimonials, getPromo } from "../actions";

export default async function AdminDashboard() {
  const [products, testimonials, promo] = await Promise.all([getProducts(), getTestimonials(), getPromo()]);
  const habis = products.filter((p) => !p.available).length;
  const tanpaFoto = products.filter((p) => !p.image).length;

  const baris = [
    { href: "/admin/products", judul: "Produk", isi: products.length ? [`${products.length} produk`, habis ? `${habis} stok habis` : "", tanpaFoto ? `${tanpaFoto} tanpa foto` : ""].filter(Boolean).join(", ") : "Belum ada produk. Mulai dari sini." },
    { href: "/admin/promo", judul: "Promo", isi: promo?.active ? `Sedang tayang: ${promo.title}` : "Tidak ada promo yang tayang" },
    { href: "/admin/testimonials", judul: "Testimoni", isi: testimonials.length ? `${testimonials.length} testimoni` : "Belum ada, bagiannya tidak tampil di situs" },
    { href: "/admin/settings", judul: "Info toko", isi: "Nomor WhatsApp, jam buka, alamat" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold">Apa yang mau diubah?</h1>
      <ul className="divide-y divide-border border-y border-border">
        {baris.map((b) => (
          <li key={b.href}>
            <Link href={b.href} className="block py-4 hover:bg-muted">
              <span className="block px-2 font-semibold">{b.judul}</span>
              <span className="block px-2 text-sm text-muted-foreground">{b.isi}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
