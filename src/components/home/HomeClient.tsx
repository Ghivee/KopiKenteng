"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { InfoToko, PETA, linkWa, rupiah } from "@/lib/toko";
import ChatBantu from "./ChatBantu";
import SiteFooter from "@/components/site-footer";

export interface Product {
  id: string;
  name: string;
  category: string;
  tastingNotes: string;
  price: number;
  weightGram: number;
  image: string;
  badge: string | null;
  available: boolean;
}
export interface Testimonial {
  name: string;
  area: string;
  quote: string;
  rating: number | null;
}
export interface Promo {
  active: boolean;
  title: string;
  description: string;
  validUntil: string | null;
}

const JUDUL = "font-[family-name:var(--font-poppins)] font-semibold tracking-tight";
const WADAH = "mx-auto max-w-6xl px-5 sm:px-8";
const TOMBOL = "inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors";

function Navbar({ toko, adaTestimoni }: { toko: InfoToko; adaTestimoni: boolean }) {
  const { theme, setTheme } = useTheme();
  const [turun, setTurun] = useState(false);
  const [buka, setBuka] = useState(false);

  useEffect(() => {
    const geser = () => setTurun(window.scrollY > 60);
    const tombol = (e: KeyboardEvent) => e.key === "Escape" && setBuka(false);
    geser();
    window.addEventListener("scroll", geser, { passive: true });
    window.addEventListener("keydown", tombol);
    return () => {
      window.removeEventListener("scroll", geser);
      window.removeEventListener("keydown", tombol);
    };
  }, []);

  const tautan = [
    { label: "Kopi", href: "#kopi" },
    { label: "Cara pesan", href: "#cara-pesan" },
    ...(adaTestimoni ? [{ label: "Testimoni", href: "#testimoni" }] : []),
    { label: "Kontak", href: "#kontak" },
  ];
  const padat = turun || buka;
  const warna = padat ? "text-foreground" : "text-white";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${padat ? "border-border bg-background" : "border-transparent"}`}>
      <div className={`${WADAH} flex h-16 items-center justify-between`}>
        <a href="#beranda" className="flex min-h-11 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-mark.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
          <span className={`${JUDUL} ${warna}`}>Kopi Kenteng</span>
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="Utama" className="hidden items-center gap-1 md:flex">
            {tautan.map((t) => (
              <a key={t.href} href={t.href} className={`${TOMBOL} px-3 font-medium ${warna} hover:underline underline-offset-4`}>{t.label}</a>
            ))}
          </nav>
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Pakai tema terang" : "Pakai tema gelap"} className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${warna}`}>
            {theme === "dark" ? <Sun aria-hidden="true" className="h-5 w-5" /> : <Moon aria-hidden="true" className="h-5 w-5" />}
          </button>
          <button type="button" onClick={() => setBuka(!buka)} aria-expanded={buka} aria-controls="menu-hp" aria-label={buka ? "Tutup menu" : "Buka menu"} className={`inline-flex h-11 w-11 items-center justify-center rounded-lg md:hidden ${warna}`}>
            {buka ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {buka && (
        <nav id="menu-hp" aria-label="Utama" className={`${WADAH} flex flex-col pb-4 md:hidden`}>
          {tautan.map((t) => (
            <a key={t.href} href={t.href} onClick={() => setBuka(false)} className="flex min-h-11 items-center border-t border-border text-sm font-medium">{t.label}</a>
          ))}
          <a href={linkWa(toko.phone, "Halo Kopi Kenteng, saya mau pesan kopi.")} target="_blank" rel="noopener noreferrer" className={`${TOMBOL} mt-3 bg-primary text-primary-foreground`}>Pesan lewat WhatsApp</a>
        </nav>
      )}
    </header>
  );
}

function Pembuka({ toko }: { toko: InfoToko }) {
  return (
    <section id="beranda" className="relative flex min-h-[88svh] items-end overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/hero-bg.jpg" alt="" width={1344} height={768} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className={`${WADAH} relative w-full pb-16 pt-28 sm:pb-24`}>
        <h1 className={`${JUDUL} max-w-2xl text-4xl leading-[1.1] text-white sm:text-6xl`}>
          Kopi dari <span className="text-kopi-gold-light">Banjarnegara</span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
          Arabica, Robusta, dan green bean. Pilih kopinya, lalu pesan lewat WhatsApp.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#kopi" className={`${TOMBOL} min-h-12 bg-kopi-gold-light text-kopi-brown hover:bg-white`}>Lihat kopi dan harga</a>
          <a href={linkWa(toko.phone, "Halo Kopi Kenteng, saya mau tanya soal kopinya.")} target="_blank" rel="noopener noreferrer" className={`${TOMBOL} min-h-12 border border-white/60 text-white hover:bg-white/15`}>Tanya lewat WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

function Katalog({ products, toko }: { products: Product[]; toko: InfoToko }) {
  return (
    <section id="kopi" className="scroll-mt-16 py-16 sm:py-24">
      <div className={WADAH}>
        <h2 className={`${JUDUL} text-3xl sm:text-4xl`}>Daftar kopi</h2>
        {products.length === 0 ? (
          <p className="mt-6 max-w-md text-muted-foreground">
            Katalog sedang kosong. <a className="font-semibold text-accent underline underline-offset-4" href={linkWa(toko.phone, "Halo Kopi Kenteng, kopi apa saja yang tersedia?")} target="_blank" rel="noopener noreferrer">Tanyakan stok lewat WhatsApp</a>.
          </p>
        ) : (
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <li key={p.id} className="flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={p.name} width={800} height={600} loading="lazy" className={`h-full w-full object-cover ${p.available ? "" : "grayscale"}`} />
                  ) : (
                    <p className="flex h-full items-center justify-center text-sm text-muted-foreground">Foto menyusul</p>
                  )}
                  {(!p.available || p.badge) && (
                    <span className="absolute left-3 top-3 rounded-md bg-background px-2.5 py-1 text-xs font-semibold">{p.available ? p.badge : "Stok habis"}</span>
                  )}
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{p.category} · {p.weightGram} g</p>
                <h3 className={`${JUDUL} mt-1 text-xl`}>{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.tastingNotes}</p>
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4">
                  <p className={`${JUDUL} text-lg tabular-nums`}>{p.price > 0 ? rupiah(p.price) : "Tanya harga"}</p>
                  <a href={linkWa(toko.phone, p.available ? `Halo Kopi Kenteng, saya mau pesan ${p.name} ${p.weightGram} g.` : `Halo Kopi Kenteng, kapan ${p.name} tersedia lagi?`)} target="_blank" rel="noopener noreferrer" className={`${TOMBOL} ${p.available ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-border hover:bg-muted"}`}>
                    {p.available ? "Pesan" : "Tanya stok"}<span className="sr-only"> {p.name}</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Promosi({ promo, toko }: { promo: Promo | null; toko: InfoToko }) {
  if (!promo?.active || !promo.title) return null;
  return (
    <section aria-label="Promo" className="bg-kopi-brown py-12 text-white">
      <div className={`${WADAH} flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between`}>
        <div>
          <h2 className={`${JUDUL} text-2xl text-kopi-gold-light`}>{promo.title}</h2>
          <p className="mt-2 max-w-xl text-white/85">{promo.description}</p>
          {promo.validUntil && <p className="mt-2 text-sm text-white/70">Berlaku sampai {promo.validUntil}</p>}
        </div>
        <a href={linkWa(toko.phone, `Halo Kopi Kenteng, saya mau pakai promo "${promo.title}".`)} target="_blank" rel="noopener noreferrer" className={`${TOMBOL} min-h-12 shrink-0 bg-kopi-gold-light text-kopi-brown hover:bg-white`}>Pesan dengan promo ini</a>
      </div>
    </section>
  );
}

const LANGKAH = [
  ["Kirim pesanan", "Tekan Pesan pada kopi yang dipilih. WhatsApp terbuka dengan nama kopinya sudah tertulis; tambahkan jumlah dan alamat."],
  ["Konfirmasi dan bayar", "Admin memastikan stok, ongkos kirim, dan rekening untuk transfer."],
  ["Pengiriman", "Pesanan dikirim ke alamat Anda. Ongkos kirim ditanggung pembeli, kecuali sedang ada promo."],
];

function CaraPesan({ toko }: { toko: InfoToko }) {
  return (
    <section id="cara-pesan" className="scroll-mt-16 border-t border-border bg-card py-16 sm:py-24">
      <div className={`${WADAH} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
        <div>
          <h2 className={`${JUDUL} text-3xl sm:text-4xl`}>Cara pesan</h2>
          {toko.storyQuote && <blockquote className="mt-8 max-w-sm text-lg italic leading-relaxed text-muted-foreground">{toko.storyQuote}</blockquote>}
        </div>
        <ol className="divide-y divide-border">
          {LANGKAH.map(([judul, isi], i) => (
            <li key={judul} className="flex gap-5 py-5 first:pt-0 last:pb-0">
              <span aria-hidden="true" className={`${JUDUL} w-6 shrink-0 text-xl text-accent`}>{i + 1}</span>
              <div>
                <h3 className="font-semibold">{judul}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{isi}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Testimoni({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null;
  return (
    <section id="testimoni" className="scroll-mt-16 border-t border-border py-16 sm:py-24">
      <div className={WADAH}>
        <h2 className={`${JUDUL} text-3xl sm:text-4xl`}>Kata pembeli</h2>
        <ul className="mt-10 columns-1 gap-8 sm:columns-2">
          {testimonials.map((t, i) => (
            <li key={i} className="mb-8 break-inside-avoid border-t border-border pt-5">
              <figure>
                <blockquote className="leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-3 text-sm text-muted-foreground">
                  {t.name}, {t.area}{t.rating ? ` · ${t.rating} dari 5` : ""}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Kontak({ toko }: { toko: InfoToko }) {
  const baris = [
    { label: "WhatsApp", nilai: toko.phone, href: linkWa(toko.phone, "Halo Kopi Kenteng.") },
    { label: "Jam buka", nilai: toko.hours },
    { label: "Alamat", nilai: toko.address, href: PETA, aksi: "Buka di Google Maps" },
    { label: "Instagram", nilai: "@" + toko.instagram, href: `https://instagram.com/${toko.instagram}` },
    { label: "Email", nilai: toko.email, href: `mailto:${toko.email}` },
  ];
  return (
    <section id="kontak" className="scroll-mt-16 border-t border-border bg-card py-16 sm:py-24">
      <div className={`${WADAH} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
        <h2 className={`${JUDUL} text-3xl sm:text-4xl`}>Kontak</h2>
        <dl className="divide-y divide-border">
          {baris.map((b) => (
            <div key={b.label} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="text-sm text-muted-foreground">{b.label}</dt>
              <dd className="break-words">
                {b.aksi ? <span className="block">{b.nilai}</span> : null}
                {b.href ? (
                  <a href={b.href} {...(b.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-8 items-center font-semibold text-accent underline underline-offset-4">{b.aksi || b.nilai}</a>
                ) : b.nilai}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function HomeClient({ products, testimonials, promo, toko, chatAktif }: { products: Product[]; testimonials: Testimonial[]; promo: Promo | null; toko: InfoToko; chatAktif: boolean }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#kopi" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3">Lewati ke daftar kopi</a>
      <Navbar toko={toko} adaTestimoni={testimonials.length > 0} />
      <main className="flex-1">
        <Pembuka toko={toko} />
        <Katalog products={products} toko={toko} />
        <Promosi promo={promo} toko={toko} />
        <CaraPesan toko={toko} />
        <Testimoni testimonials={testimonials} />
        <Kontak toko={toko} />
      </main>
      <SiteFooter toko={toko} />
      {chatAktif && <ChatBantu />}
    </div>
  );
}
