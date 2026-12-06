"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useScroll } from "framer-motion";
import { ArrowRight, ChevronDown, Clock, Coffee, Instagram, Mail, MapPin, Menu, MessageCircle, Moon, Phone, Star, Sun, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { InfoToko, linkWa, rupiah } from "@/lib/toko";
import { Konten, rapikanKonten } from "@/lib/konten";
import { catatKunjungan } from "@/lib/catat-klien";
import Muncul, { LEMBUT } from "@/components/gerak/muncul";
import SiteFooter from "@/components/site-footer";
import ProductShowcase from "./ProductShowcase";
import ChatBantu from "./ChatBantu";

export interface Product { id: string; name: string; category: string; tastingNotes: string; price: number; weightGram: number; image: string; badge: string | null; available: boolean }
export interface Testimonial { name: string; area: string; quote: string; rating: number | null }
export interface Promo { active: boolean; title: string; description: string; validUntil: string | null }

const Isi = createContext<{ konten: Konten; toko: InfoToko }>(null as never);
const useIsi = () => useContext(Isi);
const JUDUL = "font-[family-name:var(--font-poppins)] font-bold tracking-tight";
const KECIL = "font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-widest text-accent";
const WADAH = "mx-auto max-w-6xl px-5 sm:px-8";
const PIL = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition-[filter,background-color,color,border-color]";
const LUAR = { target: "_blank", rel: "noopener noreferrer" } as const;

const NAMA_NAV: Record<string, string> = { cerita: "Tentang Kami", katalog: "Katalog", testimoni: "Testimoni", kontak: "Kontak" };

function Navbar() {
  const { konten, toko } = useIsi();
  const { theme, setTheme } = useTheme();
  const [turun, setTurun] = useState(false);
  const [buka, setBuka] = useState(false);
  const [aktif, setAktif] = useState("");
  const { scrollYProgress } = useScroll();
  const tautan = konten.urutan.filter((id) => NAMA_NAV[id] && konten.tampil[id as keyof Konten["tampil"]]).map((id) => ({ id, label: NAMA_NAV[id] }));

  useEffect(() => {
    // Dibatasi satu kali per frame; posisi bagian dibaca sekali, bukan setiap gulir.
    let frame = 0;
    const geser = () => {
      frame = 0;
      setTurun(window.scrollY > 60);
      let kini = "";
      for (const el of document.querySelectorAll<HTMLElement>("main section[id]")) if (el.getBoundingClientRect().top <= window.innerHeight * 0.4) kini = el.id;
      setAktif(kini);
    };
    const jadwal = () => { if (!frame) frame = requestAnimationFrame(geser); };
    const tombol = (e: KeyboardEvent) => e.key === "Escape" && setBuka(false);
    geser();
    window.addEventListener("scroll", jadwal, { passive: true });
    window.addEventListener("keydown", tombol);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", jadwal); window.removeEventListener("keydown", tombol); };
  }, []);

  const padat = turun || buka;
  const warna = padat ? "text-foreground" : "text-white";
  const ikon = `inline-flex h-11 w-11 items-center justify-center rounded-full ${warna}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b ${padat ? "border-border bg-background" : "border-transparent"}`}>
      <div className={`${WADAH} flex h-[70px] items-center justify-between`}>
        <a href="#beranda" className="flex min-h-11 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-mark.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
          <span className={`font-[family-name:var(--font-poppins)] text-[15px] font-semibold ${warna}`}>Kopi Kenteng</span>
        </a>
        <nav aria-label="Utama" className="hidden items-center gap-1 md:flex">
          {[{ id: "beranda", label: "Beranda" }, ...tautan].map((t) => {
            const ya = aktif === t.id || (t.id === "beranda" && !aktif);
            return (
              <a key={t.id} href={`#${t.id}`} aria-current={ya ? "true" : undefined} className={`relative inline-flex min-h-11 items-center px-3 text-[13px] font-medium ${warna}`}>
                {t.label}
                {ya && <motion.span layoutId="garis-nav" className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-kopi-gold" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
              </a>
            );
          })}
        </nav>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Pakai tema terang" : "Pakai tema gelap"} className={ikon}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {theme === "dark" ? <Sun aria-hidden="true" className="h-4 w-4" /> : <Moon aria-hidden="true" className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href={linkWa(toko.phone, "Halo, saya mau order kopi")} {...LUAR} className={`hidden min-h-11 items-center rounded-full border px-5 text-[13px] font-medium md:inline-flex ${padat ? "border-foreground/25 text-foreground hover:bg-foreground hover:text-background" : "border-white/50 text-white hover:bg-white hover:text-kopi-brown"}`}>Pesan</a>
          <button type="button" onClick={() => setBuka(!buka)} aria-expanded={buka} aria-controls="menu-hp" aria-label={buka ? "Tutup menu" : "Buka menu"} className={`${ikon} md:hidden`}>
            {buka ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-kopi-gold" />
      <AnimatePresence>
        {buka && (
          <motion.nav id="menu-hp" aria-label="Utama" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: LEMBUT }} className="overflow-hidden md:hidden">
            <div className={`${WADAH} pb-4`}>
              {tautan.map((t) => <a key={t.id} href={`#${t.id}`} onClick={() => setBuka(false)} className="flex min-h-12 items-center border-t border-border text-sm font-medium">{t.label}</a>)}
              <a href={linkWa(toko.phone, "Halo, saya mau order kopi")} {...LUAR} className={`${PIL} mt-3 w-full bg-primary text-primary-foreground`}><MessageCircle aria-hidden="true" className="h-4 w-4" />Pesan via WhatsApp</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Pembuka({ pertama }: { pertama?: string }) {
  const { konten: { pembuka: p }, toko } = useIsi();
  const masuk = (jeda: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay: jeda, ease: LEMBUT } });

  return (
    <section id="beranda" className="relative flex min-h-[100svh] items-center overflow-hidden bg-kopi-brown">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <motion.p {...masuk(0)} className="font-[family-name:var(--font-poppins)] text-xs font-medium uppercase tracking-[0.2em] text-kopi-gold-light sm:text-sm">{p.kicker}</motion.p>
          <motion.h1 {...masuk(0.06)} className={`${JUDUL} mt-5 text-4xl leading-[1.1] text-white sm:text-6xl`}>
            {p.judul} <span className="text-kopi-gold-light">{p.sorot}</span>
          </motion.h1>
          <motion.p {...masuk(0.12)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0">{p.isi}</motion.p>
          <motion.div {...masuk(0.18)} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#katalog" className={`${PIL} w-full bg-kopi-gold-light text-kopi-brown hover:brightness-110 sm:w-auto`}>{p.tombolUtama}<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
            <a href={linkWa(toko.phone, "Halo Kopi Kenteng, saya mau tanya.")} {...LUAR} className={`${PIL} w-full border border-white/40 text-white hover:bg-white/10 sm:w-auto`}>{p.tombolKedua}</a>
          </motion.div>
        </div>
        {p.gambar && (
          <motion.div {...masuk(0.1)} className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
            <div className="grid grid-cols-2 items-end gap-3 sm:gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.gambar} alt="Kemasan Kopi Kenteng" width={800} height={1000} fetchPriority="high" decoding="async" className="aspect-[4/5] w-full rounded-2xl object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.gambarKedua && <img src={p.gambarKedua} alt="Kemasan Kopi Kenteng Arabika" width={800} height={1000} decoding="async" className="mb-10 aspect-[4/5] w-full rounded-2xl object-cover" />}
            </div>
          </motion.div>
        )}
      </div>
      {pertama && <a href={`#${pertama}`} aria-label="Gulir ke bawah" className="absolute bottom-4 left-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 items-center justify-center text-white/60 hover:text-white sm:inline-flex"><ChevronDown aria-hidden="true" className="h-5 w-5" /></a>}
    </section>
  );
}

function Keunggulan() {
  const { konten: { keunggulan } } = useIsi();
  if (!keunggulan.butir.length) return null;
  return (
    <section id="keunggulan" className="scroll-mt-16 border-b border-border py-16 sm:py-20">
      <div className={`${WADAH} grid gap-px bg-border sm:grid-cols-3`}>
        {keunggulan.butir.map((b, i) => (
          <Muncul key={i} jeda={i * 0.12} className="group bg-background px-6 py-8 sm:px-10 sm:py-10">
            <p className={KECIL}>{String(i + 1).padStart(2, "0")}</p>
            <span aria-hidden="true" className="mt-3 block h-0.5 w-8 rounded-full bg-kopi-gold transition-all duration-500 group-hover:w-20" />
            <h2 className="mt-4 font-[family-name:var(--font-poppins)] font-semibold">{b.judul}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.isi}</p>
          </Muncul>
        ))}
      </div>
    </section>
  );
}

function Cerita() {
  const { konten: { cerita: c } } = useIsi();
  return (
    <section id="cerita" className="scroll-mt-16 py-20 sm:py-28">
      <div className={`${WADAH} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
        <Muncul>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {c.gambar && <img src={c.gambar} alt={c.judul} width={1200} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover object-[50%_40%]" />}
          </div>
        </Muncul>
        <Muncul jeda={0.15}>
          <p className={KECIL}>{c.kicker}</p>
          <h2 className={`${JUDUL} mt-3 text-3xl leading-tight sm:text-4xl`}>{c.judul}</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">{c.isi}</p>
          {c.kutipan && (
            <figure className="mt-7">
              <blockquote className="text-lg italic leading-relaxed sm:text-xl">&ldquo;{c.kutipan}&rdquo;</blockquote>
              {c.oleh && <figcaption className="mt-3 text-sm text-muted-foreground">{c.oleh}</figcaption>}
            </figure>
          )}
        </Muncul>
      </div>
    </section>
  );
}

function Kepala({ kicker, judul, isi }: { kicker: string; judul: string; isi?: string }) {
  return (
    <Muncul className="mb-12 sm:mb-16">
      <p className={KECIL}>{kicker}</p>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className={`${JUDUL} text-3xl sm:text-4xl`}>{judul}</h2>
        {isi && <p className="max-w-sm text-sm text-muted-foreground">{isi}</p>}
      </div>
    </Muncul>
  );
}

function Katalog({ products }: { products: Product[] }) {
  const { konten: { katalog }, toko } = useIsi();
  const jenis = [...new Set(products.map((p) => p.category))];
  const [saring, setSaring] = useState("");
  const tampil = products.filter((p) => !saring || p.category === saring);
  return (
    <section id="katalog" className="scroll-mt-16 border-t border-border bg-muted/40 py-20 sm:py-28">
      <div className={WADAH}>
        <Kepala {...katalog} />
        {jenis.length > 1 && (
          <div role="group" aria-label="Saring jenis kopi" className="-mt-6 mb-10 flex flex-wrap gap-2">
            {["", ...jenis].map((j) => <button key={j || "semua"} type="button" aria-pressed={saring === j} onClick={() => setSaring(j)} className={`min-h-11 rounded-full border px-5 text-sm font-medium ${saring === j ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-kopi-gold"}`}>{j || "Semua"}</button>)}
          </div>
        )}
        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border py-16 text-center">
            <Coffee aria-hidden="true" className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Produk belum tersedia. <a href={linkWa(toko.phone, "Halo, kopi apa saja yang tersedia?")} {...LUAR} className="font-semibold text-accent underline">Tanyakan lewat WhatsApp</a>.</p>
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {tampil.map((p, i) => (
                <motion.li key={p.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.45, delay: (i % 3) * 0.06, ease: LEMBUT }} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-kopi-gold">
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt={p.name} width={800} height={1000} loading="lazy" decoding="async" className={`h-full w-full object-cover ${p.available ? "" : "grayscale"}`} />
                    ) : <p className="flex h-full flex-col items-center justify-center gap-2 text-sm text-muted-foreground"><Coffee aria-hidden="true" className="h-8 w-8" />Foto menyusul</p>}
                    {(!p.available || p.badge) && <span className="absolute left-3 top-3 rounded-full bg-kopi-brown px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">{p.available ? p.badge : "Stok habis"}</span>}
                    <span className="absolute right-3 top-3 rounded-full border border-border bg-background/90 px-3 py-1 text-[11px] font-medium">{p.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-[family-name:var(--font-poppins)] font-semibold">{p.name}</h3>
                    <p className="mb-5 mt-1 text-sm leading-relaxed text-muted-foreground">{p.tastingNotes}</p>
                    <div className="mt-auto flex items-center justify-between gap-3">
                      <div>
                        <p className="font-[family-name:var(--font-poppins)] font-bold tabular-nums">{p.price > 0 ? rupiah(p.price) : "Hubungi kami"}</p>
                        <p className="text-xs text-muted-foreground">{p.weightGram}g</p>
                      </div>
                      <a href={linkWa(toko.phone, p.available ? `Halo Kopi Kenteng, saya mau pesan ${p.name}` : `Halo Kopi Kenteng, kapan ${p.name} tersedia lagi?`)} {...LUAR} data-produk={p.name} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-foreground/25 px-4 text-xs font-medium hover:border-foreground hover:bg-foreground hover:text-background">
                        {p.available ? "Pesan" : "Tanya stok"}<span className="sr-only"> {p.name}</span><ArrowRight aria-hidden="true" className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </motion.li>
              ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Promosi({ promo }: { promo: Promo | null }) {
  const { toko } = useIsi();
  if (!promo?.active || !promo.title) return null;
  return (
    <section aria-label="Promo" className="bg-kopi-brown py-14 text-center text-white sm:py-20">
      <Muncul className="mx-auto max-w-3xl px-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Penawaran terbatas</p>
        <h2 className={`${JUDUL} mt-3 text-2xl text-kopi-gold-light sm:text-3xl`}>{promo.title}</h2>
        <p className="mx-auto mt-4 max-w-lg text-white/85">{promo.description}</p>
        {promo.validUntil && <p className="mt-3 text-sm text-kopi-gold-light">Berlaku hingga {promo.validUntil}</p>}
        <a href={linkWa(toko.phone, `Halo Kopi Kenteng, saya mau klaim promo "${promo.title}"`)} {...LUAR} data-produk={`Promo ${promo.title}`} className={`${PIL} mt-7 bg-kopi-gold-light text-kopi-brown hover:brightness-110`}>Klaim sekarang<ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
      </Muncul>
    </section>
  );
}

function Testimoni({ testimonials }: { testimonials: Testimonial[] }) {
  const { konten: { testimoni } } = useIsi();
  return (
    <section id="testimoni" className="scroll-mt-16 border-t border-border py-20 sm:py-28">
      <div className={WADAH}>
        <Kepala kicker={testimoni.kicker} judul={testimoni.judul} />
        {testimonials.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={i}>
                <Muncul jeda={(i % 3) * 0.1} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-kopi-gold">
                  {t.rating ? <p role="img" aria-label={`${t.rating} dari 5`} className="mb-4 flex gap-0.5">{Array.from({ length: t.rating }).map((_, j) => <Star key={j} aria-hidden="true" className="h-3.5 w-3.5 fill-kopi-gold text-kopi-gold" />)}</p> : null}
                  <blockquote className="flex-1 text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                  <p className="mt-5 border-t border-border pt-5 text-sm font-semibold">{t.name}<span className="block text-xs font-normal text-muted-foreground">{t.area}</span></p>
                </Muncul>
              </li>
            ))}
          </ul>
        ) : <p className="rounded-2xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">{testimoni.kosong}</p>}
      </div>
    </section>
  );
}

function Kontak() {
  const { konten: { kontak }, toko } = useIsi();
  const butir = [
    { icon: MapPin, label: "Lokasi", nilai: toko.address, href: kontak.peta },
    { icon: Clock, label: "Jam buka", nilai: toko.hours, href: "" },
    { icon: Phone, label: "WhatsApp", nilai: toko.phone, href: linkWa(toko.phone, "Halo Kopi Kenteng.") },
    { icon: Mail, label: "Email", nilai: toko.email, href: `mailto:${toko.email}` },
    { icon: Instagram, label: "Instagram", nilai: "@" + toko.instagram, href: `https://instagram.com/${toko.instagram}` },
  ];
  return (
    <section id="kontak" className="scroll-mt-16 border-t border-border bg-muted/40 py-20 sm:py-28">
      <div className={WADAH}>
        <Kepala kicker={kontak.kicker} judul={kontak.judul} />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <Muncul>
            <dl className="space-y-4">
              {butir.map((b) => (
                <div key={b.label} className="flex items-start gap-4">
                  <b.icon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{b.label}</dt>
                    <dd className="break-words text-sm">{b.href ? <a href={b.href} {...(b.href.startsWith("http") ? LUAR : {})} className="inline-flex min-h-8 items-center underline-offset-4 hover:text-accent hover:underline">{b.nilai}</a> : b.nilai}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <a href={linkWa(toko.phone, "Halo, saya mau order kopi")} {...LUAR} className={`${PIL} mt-7 bg-primary text-primary-foreground hover:brightness-110`}><MessageCircle aria-hidden="true" className="h-4 w-4" />Chat via WhatsApp</a>
          </Muncul>
          {kontak.cariPeta && (
            <Muncul jeda={0.15} className="overflow-hidden rounded-2xl border border-border">
              <iframe title="Peta lokasi Kopi Kenteng" src={`https://maps.google.com/maps?q=${encodeURIComponent(kontak.cariPeta)}&z=12&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[320px] w-full border-0" />
            </Muncul>
          )}
        </div>
      </div>
    </section>
  );
}

export default function HomeClient({ products, testimonials, promo, toko, chatAktif, konten: awal }: { products: Product[]; testimonials: Testimonial[]; promo: Promo | null; toko: InfoToko; chatAktif: boolean; konten: Konten }) {
  const [konten, setKonten] = useState(awal);
  useEffect(() => setKonten(awal), [awal]);

  // Pratinjau admin: draf dikirim dari halaman induk di alamat yang sama.
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("pratinjau") || window.parent === window) { catatKunjungan("buka"); return; }
    const terima = (e: MessageEvent) => { if (e.origin !== location.origin) return;
      if (e.data?.jenis === "konten") setKonten(rapikanKonten(e.data.data));
      if (e.data?.jenis === "gulir") document.getElementById(String(e.data.id))?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("message", terima);
    window.parent.postMessage({ jenis: "siap" }, location.origin);
    return () => window.removeEventListener("message", terima);
  }, []);
  useEffect(() => {
    const klik = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="https://wa.me/"]') as HTMLElement | null;
      if (a) catatKunjungan("pesan", a.dataset.produk || "Tombol umum");
    };
    document.addEventListener("click", klik);
    return () => document.removeEventListener("click", klik);
  }, []);

  const bagian: Record<string, React.ReactNode> = {
    keunggulan: <Keunggulan />, cerita: <Cerita />, karakter: <ProductShowcase data={konten.karakter} />,
    katalog: <><Katalog products={products} /><Promosi promo={promo} /></>, testimoni: <Testimoni testimonials={testimonials} />, kontak: <Kontak />,
  };
  const tampil = konten.urutan.filter((id) => konten.tampil[id as keyof Konten["tampil"]]);
  const warna = { "--merek-emas": konten.tema.emas, "--merek-emas-muda": konten.tema.emasMuda, "--merek-cokelat": konten.tema.cokelat } as React.CSSProperties;

  return (
    <Isi.Provider value={{ konten, toko }}>
      <MotionConfig reducedMotion="user">
        <div style={warna} className="flex min-h-screen flex-col">
          <a href="#katalog" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-background focus:px-4 focus:py-3">Lewati ke katalog</a>
          <Navbar />
          <main className="flex-1">
            <Pembuka pertama={tampil[0]} />
            {tampil.map((id) => <div key={id}>{bagian[id]}</div>)}
            {!konten.tampil.katalog && <Promosi promo={promo} />}
          </main>
          <SiteFooter toko={toko} konten={konten} />
          {chatAktif && konten.asisten.aktif && <ChatBantu asisten={konten.asisten} />}
        </div>
      </MotionConfig>
    </Isi.Provider>
  );
}
