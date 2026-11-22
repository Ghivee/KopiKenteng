import { getProducts, getTestimonials, getPromo } from "./actions"
import { Package, MessageSquare, Tag, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

export default async function AdminDashboard() {
  const products = await getProducts()
  const testimonials = await getTestimonials()
  const promo = await getPromo()

  // Ambil 3 produk terakhir (asumsi urutan dari DB sesuai ID/tanggal)
  const recentProducts = products.slice(0, 4)

  const stats = [
    {
      title: "Total Produk",
      value: products.length,
      icon: Package,
      desc: "Varian kopi tersedia",
    },
    {
      title: "Total Testimoni",
      value: testimonials.length,
      icon: MessageSquare,
      desc: "Ulasan dari pelanggan",
    },
    {
      title: "Promo Aktif",
      value: promo?.active ? "Ya" : "Tidak",
      icon: Tag,
      desc: promo?.active ? promo.title : "Tidak ada promo",
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-poppins)] text-foreground tracking-tight">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-1.5 font-[family-name:var(--font-plus-jakarta)]">
          Ringkasan data Kopi Kenteng hari ini.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {stats.map((stat, i) => (
          <div key={i} className="bg-card border border-border p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 bg-muted rounded-xl">
                <stat.icon className="w-4 h-4 text-foreground" />
              </div>
              <h3 className="text-sm font-medium text-muted-foreground font-[family-name:var(--font-plus-jakarta)]">
                {stat.title}
              </h3>
            </div>
            
            <div>
              <p className="text-4xl font-bold font-[family-name:var(--font-poppins)] text-foreground tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-[family-name:var(--font-plus-jakarta)]">
                {stat.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Aktivitas Terbaru / Produk Terkini */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm mt-8">
        <div className="px-6 py-4 border-b border-border bg-muted/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <h2 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">Aktivitas Produk Terbaru</h2>
          </div>
          <Link href="/admin/products" className="text-xs font-semibold text-kopi-gold hover:text-kopi-gold/80 flex items-center gap-1 transition-colors">
            Lihat Semua <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        
        {recentProducts.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground">Belum ada produk yang ditambahkan.</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {recentProducts.map((p) => (
              <div key={p.id} className="p-5 flex items-center justify-between hover:bg-muted/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl border border-border bg-muted/30 overflow-hidden shrink-0 flex items-center justify-center">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <Package className="w-5 h-5 text-muted-foreground/30" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground font-[family-name:var(--font-poppins)] text-sm">{p.name}</h3>
                    <p className="text-xs text-muted-foreground font-[family-name:var(--font-plus-jakarta)] mt-0.5">
                      Ditambahkan ke kategori <span className="font-medium text-foreground">{p.category}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold bg-muted px-2 py-1 rounded-md text-muted-foreground">
                    Rp {p.price.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

