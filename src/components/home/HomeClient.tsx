"use client";

import React, { useEffect, useState, useRef, createContext, useContext } from "react";
import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import {
  Sun,
  Moon,
  Menu,
  X,
  MapPin,
  Clock,
  Phone,
  Mail,
  Instagram,
  ChevronRight,
  Coffee,
  Star,
  MessageCircle,
  Sparkles,
  Send,
  ArrowRight,
} from "lucide-react";
import ProductShowcase from "./ProductShowcase";

/* ─── Data Types ─── */
interface Product {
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

interface Testimonial {
  name: string;
  area: string;
  quote: string;
  rating: number | null;
}

interface Promo {
  active: boolean;
  title: string;
  description: string;
  validUntil: string | null;
}

const SettingsContext = createContext<any>(null);

function useSiteSettings() {
  const settings = useContext(SettingsContext);
  const WA_NUMBER = settings?.phone?.replace(/\D/g, '') || "6281559649530";
  const WA_BASE = `https://wa.me/${WA_NUMBER}`;
  const WA_GENERAL = `${WA_BASE}?text=Halo, saya mau order kopi`;
  return { settings, WA_NUMBER, WA_BASE, WA_GENERAL };
}

/* ─── Scroll Reveal Hook ─── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function RevealSection({
  children,
  className = "",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} {...props}>
      {children}
    </div>
  );
}

/* ─── Navbar ─── */
function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { WA_GENERAL } = useSiteSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang Kami", href: "#brand-story" },
    { label: "Katalog", href: "#katalog" },
    { label: "Testimoni", href: "#testimonials" },
  ];

  return (
    <nav
      suppressHydrationWarning
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[70px]">
          {/* Logo */}
          <a href="#beranda" className="flex items-center gap-3 shrink-0">
            <img
              src="/images/logo-mark.jpg"
              alt=""
              className="h-10 w-10 rounded-full object-cover"
            />
            <span
              suppressHydrationWarning
              className={`font-[family-name:var(--font-poppins)] font-semibold text-[15px] tracking-tight transition-colors duration-300 ${
                scrolled ? "text-foreground" : "text-white"
              }`}
            >
              Kopi Kenteng
            </span>
          </a>

          {/* Desktop Center Links */}
          <div className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                suppressHydrationWarning
                className={`text-[13px] font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-foreground/60 hover:text-foreground"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              suppressHydrationWarning
              className={`p-2 rounded-md transition-colors ${
                scrolled
                  ? "text-foreground/50 hover:text-foreground hover:bg-muted"
                  : "text-white/60 hover:text-white"
              }`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              suppressHydrationWarning
              className={`text-[13px] font-medium px-4 py-2 rounded-full border transition-all duration-300 ${
                scrolled
                  ? "border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
                  : "border-white/40 text-white hover:bg-white hover:text-kopi-brown"
              }`}
            >
              Pesan
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              suppressHydrationWarning
              className={`p-2 transition-colors ${
                scrolled ? "text-foreground/60" : "text-white/70"
              }`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              suppressHydrationWarning
              className={`p-2 transition-colors ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-80 border-b border-border" : "max-h-0"
        } bg-background/98 backdrop-blur-md`}
      >
        <div className="px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-border mt-2">
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-foreground text-background font-medium px-4 py-3 rounded-xl mt-2 text-sm transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  const { WA_GENERAL } = useSiteSettings();
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Biji kopi premium Kopi Kenteng"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-5">
            <p className="text-kopi-gold-light text-xs sm:text-sm uppercase tracking-[0.2em] font-medium font-[family-name:var(--font-poppins)]">
              Kopi Nusantara Premium · Banjarnegara
            </p>
            <h1 className="font-[family-name:var(--font-poppins)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Kemurnian Biji Kopi,{" "}
              <span className="text-kopi-gold-light">Langsung di Genggaman</span>
            </h1>
            <p className="text-white/85 text-base sm:text-lg max-w-xl mx-auto leading-relaxed font-[family-name:var(--font-plus-jakarta)]">
              Dipanggang dalam batch kecil. Dikirim segar. Untuk mereka yang paham kualitas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#katalog"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-kopi-gold-light text-kopi-brown font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-300 hover:brightness-110 active:scale-95"
            >
              Lihat Koleksi
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/30 text-white/80 hover:text-white hover:border-white/60 font-medium px-7 py-3.5 rounded-full text-sm transition-all duration-300 active:scale-95"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#trust" className="text-white/30 hover:text-white/60 transition-colors block">
          <ChevronRight className="h-5 w-5 rotate-90 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

/* ─── Trust Section ─── */
function TrustSection() {
  const trustItems = [
    { label: "Sumber Jelas", desc: "100% biji kopi dataran tinggi Banjarnegara, Jawa Tengah" },
    { label: "Fresh Roast", desc: "Disangrai manual, per batch kecil, untuk menjaga aroma terbaik" },
    { label: "Terpercaya", desc: "Dipercaya pelanggan setia dari seluruh Indonesia" },
  ];

  return (
    <section id="trust" className="py-16 sm:py-20 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border">
            {trustItems.map((item, i) => (
              <div key={i} className="bg-background px-6 sm:px-10 py-8 sm:py-10 flex flex-col gap-2">
                <p className="text-xs uppercase tracking-widest text-kopi-gold font-semibold font-[family-name:var(--font-poppins)]">
                  0{i + 1}
                </p>
                <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-base text-foreground">
                  {item.label}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-[family-name:var(--font-plus-jakarta)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ─── Brand Story Section ─── */
function BrandStorySection() {
  const { settings } = useSiteSettings();
  return (
    <section id="brand-story" className="py-20 sm:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
              <img
                src="/images/brand-story.jpg"
                alt="Proses sangrai kopi Kopi Kenteng"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="space-y-7">
              <div className="space-y-3">
                <p className="text-kopi-gold text-xs uppercase tracking-widest font-semibold font-[family-name:var(--font-poppins)]">
                  Filosofi Kami
                </p>
                <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                  Bukan Sekadar Kopi.<br />Sebuah Dedikasi.
                </h2>
              </div>
              <p className="text-muted-foreground text-base leading-relaxed font-[family-name:var(--font-plus-jakarta)]">
                Di Kopi Kenteng, kami percaya bahwa setiap cangkir kopi bercerita. Dari dataran tinggi yang sejuk hingga proses roasting yang teliti, kami menjaga warisan rasa untuk memastikan Anda menikmati kekayaan kopi Indonesia seutuhnya.
              </p>
              <p className="text-foreground/70 text-lg sm:text-xl italic leading-relaxed font-[family-name:var(--font-plus-jakarta)] border-l-2 border-kopi-gold pl-5">
                {settings?.storyQuote || "\"Kopi bukan sekadar minuman — ia adalah cara kami berbagi kehangatan dengan Anda.\""}
              </p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-plus-jakarta)]">
                — Owner Kopi Kenteng
              </p>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ─── Katalog Produk Section ─── */
function KatalogSection({ products }: { products: Product[] }) {
  const { WA_BASE } = useSiteSettings();
  return (
    <section id="katalog" className="py-20 sm:py-28 bg-muted/30 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <RevealSection>
          <div className="mb-12 sm:mb-16">
            <p className="text-kopi-gold text-xs uppercase tracking-widest font-semibold font-[family-name:var(--font-poppins)] mb-3">
              Koleksi
            </p>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold text-foreground">
                Varian Pilihan
              </h2>
              <p className="text-muted-foreground text-sm max-w-sm font-[family-name:var(--font-plus-jakarta)]">
                Biji kopi unggulan untuk setiap selera dan metode penyeduhan.
              </p>
            </div>
          </div>
        </RevealSection>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {products.map((product) => (
              <RevealSection key={product.id}>
                <div className="product-card bg-card border border-border hover:border-kopi-gold/40 rounded-xl overflow-hidden flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-kopi-gold text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm text-foreground/70 text-[11px] font-medium px-2.5 py-1 rounded-full border border-border">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-base text-foreground mb-1">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5 font-[family-name:var(--font-plus-jakarta)]">
                      {product.tastingNotes}
                    </p>

                    <div className="mt-auto flex items-center justify-between">
                      <div>
                        {product.price > 0 ? (
                          <p className="font-[family-name:var(--font-poppins)] font-bold text-base text-foreground">
                            Rp {product.price.toLocaleString("id-ID")}
                          </p>
                        ) : (
                          <p className="text-sm text-muted-foreground">Hubungi kami</p>
                        )}
                        <p className="text-xs text-muted-foreground mt-0.5">{product.weightGram}g</p>
                      </div>
                      <a
                        href={`${WA_BASE}?text=Halo Kopi Kenteng, saya mau pesan ${encodeURIComponent(product.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-foreground/20 hover:border-foreground hover:bg-foreground hover:text-background text-foreground font-medium px-4 py-2 rounded-full text-xs transition-all duration-200 active:scale-95"
                      >
                        Pesan
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        ) : (
          <RevealSection>
            <div className="text-center py-16 sm:py-20 border border-dashed border-border rounded-2xl">
              <Coffee className="h-10 w-10 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground text-sm font-[family-name:var(--font-plus-jakarta)]">
                Produk belum tersedia. Hubungi kami untuk informasi lebih lanjut.
              </p>
            </div>
          </RevealSection>
        )}
      </div>
    </section>
  );
}

/* ─── Promo Banner Section ─── */
function PromoSection({ promo }: { promo: Promo | null }) {
  const { WA_GENERAL } = useSiteSettings();
  if (!promo || !promo.active) return null;

  return (
    <section className="py-12 sm:py-16 bg-foreground text-background">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <RevealSection>
          <div className="text-center space-y-5">
            <p className="text-background/50 text-xs uppercase tracking-widest font-semibold font-[family-name:var(--font-poppins)]">
              Penawaran Terbatas
            </p>
            <h3 className="font-[family-name:var(--font-poppins)] text-2xl sm:text-3xl font-bold">
              {promo.title}
            </h3>
            <p className="text-background/60 text-base max-w-lg mx-auto font-[family-name:var(--font-plus-jakarta)]">
              {promo.description}
            </p>
            {promo.validUntil && (
              <p className="text-kopi-gold text-sm font-medium">
                Berlaku hingga {promo.validUntil}
              </p>
            )}
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-background text-foreground font-semibold px-7 py-3.5 rounded-full text-sm transition-all hover:bg-background/90 active:scale-95"
            >
              Klaim Sekarang
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ─── Testimonials Section ─── */
function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-background border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <RevealSection>
          <div className="mb-12 sm:mb-16">
            <p className="text-kopi-gold text-xs uppercase tracking-widest font-semibold font-[family-name:var(--font-poppins)] mb-3">
              Testimoni
            </p>
            <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold text-foreground">
              Kata Mereka
            </h2>
          </div>
        </RevealSection>

        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {testimonials.map((t, i) => (
              <RevealSection key={i}>
                <div className="bg-card border border-border hover:border-kopi-gold/30 rounded-xl p-6 flex flex-col h-full transition-all duration-200">
                  {t.rating && (
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="h-3.5 w-3.5 fill-kopi-gold text-kopi-gold" />
                      ))}
                    </div>
                  )}
                  <p className="text-foreground/80 text-sm leading-relaxed flex-1 font-[family-name:var(--font-plus-jakarta)]">
                    "{t.quote}"
                  </p>
                  <div className="mt-5 pt-5 border-t border-border">
                    <p className="font-[family-name:var(--font-poppins)] font-semibold text-sm text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.area}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        ) : (
          <RevealSection>
            <div className="text-center py-16 border border-dashed border-border rounded-2xl">
              <p className="text-muted-foreground text-sm font-[family-name:var(--font-plus-jakarta)]">
                Testimoni akan ditampilkan di sini.
              </p>
            </div>
          </RevealSection>
        )}
      </div>
    </section>
  );
}

/* ─── Kontak Section ─── */
function KontakSection() {
  const { settings, WA_GENERAL } = useSiteSettings();

  const contactItems = [
    { icon: MapPin, label: "Lokasi", value: settings?.address || "Banjarnegara, Jawa Tengah", href: "https://maps.app.goo.gl/CQx1vkLC66iJLccg6" },
    { icon: Clock, label: "Jam Buka", value: settings?.hours || "Senin–Minggu, 09.00–17.00 WIB", href: null },
    { icon: Phone, label: "WhatsApp", value: settings?.phone || "+62 815-5964-9530", href: WA_GENERAL },
    { icon: Mail, label: "Email", value: settings?.email || "ghifariahmad212@gmail.com", href: `mailto:${settings?.email || "ghifariahmad212@gmail.com"}` },
    { icon: Instagram, label: "Instagram", value: settings?.instagram ? `@${settings.instagram}` : "@kopikenteng", href: `https://instagram.com/${settings?.instagram || "kopikenteng"}` },
  ];

  return (
    <section id="kontak" className="py-20 sm:py-28 bg-muted/20 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <RevealSection>
          <div className="mb-12 sm:mb-16">
            <p className="text-kopi-gold text-xs uppercase tracking-widest font-semibold font-[family-name:var(--font-poppins)] mb-3">
              Kontak
            </p>
            <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold text-foreground">
              Hubungi Kami
            </h2>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <RevealSection>
            <div className="space-y-5">
              {contactItems.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="shrink-0 mt-0.5">
                    <item.icon className="h-4 w-4 text-kopi-gold" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold font-[family-name:var(--font-poppins)] mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm text-foreground hover:text-kopi-gold transition-colors font-[family-name:var(--font-plus-jakarta)]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-foreground font-[family-name:var(--font-plus-jakarta)]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-4">
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-foreground text-background font-medium px-6 py-3 rounded-full text-sm transition-all hover:opacity-80 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat via WhatsApp
                </a>
              </div>
            </div>
          </RevealSection>

          <RevealSection>
            <div className="rounded-xl overflow-hidden border border-border h-full min-h-[280px] sm:min-h-[360px] relative group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63274.07!2d109.65!3d-7.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7aa1234567890%3A0x1234567890abcdef!2sBanjarnegara%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "280px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Kopi Kenteng"
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-background/30 backdrop-blur-[1px] flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <a
                  href="https://maps.app.goo.gl/CQx1vkLC66iJLccg6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-background text-foreground px-5 py-2.5 rounded-full font-medium text-sm shadow-lg border border-border hover:bg-muted transition-colors translate-y-2 group-hover:translate-y-0 duration-300"
                >
                  <MapPin className="h-4 w-4 text-kopi-gold" />
                  Buka di Google Maps
                </a>
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  const { WA_GENERAL } = useSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/images/logo-mark.jpg" alt="" className="h-9 w-9 rounded-full object-cover" />
              <span className="font-[family-name:var(--font-poppins)] font-semibold text-[15px]">Kopi Kenteng</span>
            </div>
            <p className="text-background/50 text-sm leading-relaxed font-[family-name:var(--font-plus-jakarta)]">
              Biji kopi premium asal Banjarnegara, dipanggang dengan dedikasi.
            </p>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-poppins)] font-semibold text-xs uppercase tracking-widest text-background/40 mb-4">Navigasi</h4>
            <ul className="space-y-2.5">
              {[
                { label: "Tentang Kami", href: "#brand-story" },
                { label: "Katalog", href: "#katalog" },
                { label: "Testimoni", href: "#testimonials" },
                { label: "Kontak", href: "#kontak" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-background/60 hover:text-background text-sm transition-colors font-[family-name:var(--font-plus-jakarta)]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-poppins)] font-semibold text-xs uppercase tracking-widest text-background/40 mb-4">Informasi</h4>
            <ul className="space-y-2.5">
              <li><Link href="/faq" className="text-background/60 hover:text-background text-sm transition-colors font-[family-name:var(--font-plus-jakarta)]">FAQ</Link></li>
              <li><Link href="/syarat-ketentuan" className="text-background/60 hover:text-background text-sm transition-colors font-[family-name:var(--font-plus-jakarta)]">Syarat & Ketentuan</Link></li>
              <li><Link href="/privacy-policy" className="text-background/60 hover:text-background text-sm transition-colors font-[family-name:var(--font-plus-jakarta)]">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-poppins)] font-semibold text-xs uppercase tracking-widest text-background/40 mb-4">Sosial</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="https://instagram.com/kopikenteng" target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background text-sm transition-colors inline-flex items-center gap-2 font-[family-name:var(--font-plus-jakarta)]">
                  <Instagram className="h-3.5 w-3.5" />@kopikenteng
                </a>
              </li>
              <li>
                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="text-background/60 hover:text-background text-sm transition-colors inline-flex items-center gap-2 font-[family-name:var(--font-plus-jakarta)]">
                  <MessageCircle className="h-3.5 w-3.5" />WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-background/30 text-xs font-[family-name:var(--font-plus-jakarta)]">© {year} Kopi Kenteng. All rights reserved.</p>
          <p className="text-background/20 text-xs font-[family-name:var(--font-plus-jakarta)]">Made with care in Banjarnegara.</p>
        </div>
      </div>
    </footer>
  );
}

import { useChat } from 'ai/react';

const QUICK_REPLIES = [
  "Apa bedanya Robusta & Arabica?",
  "Cara memesan?",
  "Ada pengiriman ke luar kota?",
  "Cara seduh yang tepat?",
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3 bg-muted/60 rounded-2xl rounded-tl-sm self-start w-fit">
      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0ms]" />
      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:150ms]" />
      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:300ms]" />
    </div>
  );
}

function FloatingAIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const chatRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { messages, input, handleInputChange, handleSubmit: handleChatSubmit, append, isLoading, error } = useChat({
    api: '/api/chat',
    initialMessages: [
      { id: '1', role: 'assistant', content: 'Halo! ☕ Saya asisten AI Kopi Kenteng (Powered by Groq). Tanya apapun tentang produk, cara pesan, atau cara menyeduh kopi kami!' },
    ],
  });

  const handleOpen = () => {
    setIsOpen(true);
    setHasOpened(true);
    setTimeout(() => inputRef.current?.focus(), 350);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) return;
    setShowQuickReplies(false);
    handleChatSubmit(e);
  };

  const sendQuickReply = (text: string) => {
    setShowQuickReplies(false);
    append({ role: 'user', content: text });
  };

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isLoading]);

  return (
    <>
      <style>{`
        @keyframes smallWave {
          0%, 20%, 100% { transform: translateY(0); }
          10% { transform: translateY(-3px); }
        }
        @keyframes chatSlideIn {
          from { opacity: 0; transform: translateY(8px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .chat-enter { animation: chatSlideIn 0.22s cubic-bezier(0.16,1,0.3,1) forwards; }
      `}</style>

      {/* Chat Window */}
      <div
        className={`fixed z-50 flex flex-col bg-card border border-border rounded-2xl shadow-2xl overflow-hidden
          bottom-[76px] right-4 left-4
          sm:left-auto sm:bottom-[84px] sm:right-6 sm:w-[380px]
          ${isOpen ? 'opacity-100 pointer-events-auto chat-enter' : 'opacity-0 pointer-events-none'}`}
        style={{ maxHeight: 'min(520px, calc(100svh - 120px))' }}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-border flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-full bg-kopi-gold/10 border border-kopi-gold/20 flex items-center justify-center shrink-0">
              <Sparkles className="h-3.5 w-3.5 text-kopi-gold" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-card" />
            </div>
            <div>
              <p className="font-semibold text-[13px] font-[family-name:var(--font-poppins)] text-foreground leading-none">
                Asisten AI Kenteng
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {isLoading ? 'Sedang berpikir...' : 'Online & siap membantu'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-muted transition-colors"
            aria-label="Tutup chat"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <div
          ref={chatRef}
          className="flex-1 overflow-y-auto p-4 flex flex-col gap-3"
          style={{ minHeight: 0 }}
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`max-w-[86%] text-[13px] leading-relaxed font-[family-name:var(--font-plus-jakarta)] whitespace-pre-wrap ${
                msg.role === 'assistant' || msg.role === 'system'
                  ? 'self-start bg-muted/60 text-foreground rounded-2xl rounded-tl-sm px-4 py-2.5'
                  : 'self-end bg-foreground text-background rounded-2xl rounded-tr-sm px-4 py-2.5'
              }`}
            >
              {msg.content}
            </div>
          ))}

          {error && (
            <div className="self-start max-w-[86%] text-[13px] leading-relaxed font-[family-name:var(--font-plus-jakarta)] bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl rounded-tl-sm px-4 py-2.5">
              ⚠️ Maaf, terjadi kesalahan: {error.message}
            </div>
          )}

          {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
            <TypingIndicator />
          )}

          {/* Quick reply chips */}
          {showQuickReplies && messages.length === 1 && !isLoading && (
            <div className="flex flex-col gap-2 mt-1">
              <p className="text-[11px] text-muted-foreground font-[family-name:var(--font-plus-jakarta)]">
                Pertanyaan populer:
              </p>
              {QUICK_REPLIES.map((q) => (
                <button
                  key={q}
                  onClick={() => sendQuickReply(q)}
                  className="text-[12px] font-medium px-3.5 py-2 rounded-xl border border-border bg-card text-foreground/70 hover:border-kopi-gold/50 hover:text-foreground hover:bg-muted/50 transition-all duration-200 font-[family-name:var(--font-plus-jakarta)] text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={onSubmit}
          className="px-3 py-2.5 border-t border-border flex items-center gap-2 shrink-0"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Ketik pertanyaan Anda..."
            className="flex-1 min-w-0 bg-muted/40 border-0 rounded-xl px-3.5 py-2.5 text-[13px] focus:outline-none focus:ring-1 focus:ring-kopi-gold/30 font-[family-name:var(--font-plus-jakarta)] placeholder:text-muted-foreground/50"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="w-8 h-8 rounded-xl bg-foreground text-background flex items-center justify-center disabled:opacity-25 hover:opacity-80 transition-all active:scale-90 shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>

      {/* Floating Launcher */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5">
        {/* Wave badge — only shown before first open */}
        {!hasOpened && (
          <div
            className={`cursor-pointer transition-all duration-500 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            onClick={handleOpen}
          >
            <div className="bg-foreground text-background px-4 py-1.5 rounded-full shadow-lg">
              <div className="text-[11px] font-semibold font-[family-name:var(--font-poppins)] flex gap-[1px]">
                <span style={{ animation: 'smallWave 3s infinite 0ms' }}>T</span>
                <span style={{ animation: 'smallWave 3s infinite 100ms' }}>a</span>
                <span style={{ animation: 'smallWave 3s infinite 200ms' }}>n</span>
                <span style={{ animation: 'smallWave 3s infinite 300ms' }}>y</span>
                <span style={{ animation: 'smallWave 3s infinite 400ms' }}>a</span>
                <span className="w-[3px]" />
                <span style={{ animation: 'smallWave 3s infinite 600ms' }}>A</span>
                <span style={{ animation: 'smallWave 3s infinite 700ms' }}>I</span>
              </div>
            </div>
          </div>
        )}

        {/* Main button */}
        <button
          onClick={() => (isOpen ? setIsOpen(false) : handleOpen())}
          className="w-12 h-12 sm:w-14 sm:h-14 bg-foreground text-background rounded-full flex items-center justify-center shadow-xl hover:opacity-90 transition-all duration-200 active:scale-95"
          aria-label="Toggle AI Chat"
        >
          <div className={`transition-transform duration-300 ${isOpen ? 'rotate-90' : 'rotate-0'}`}>
            {isOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <div className="relative">
                <MessageCircle className="h-5 w-5 stroke-[1.5]" />
                <Sparkles className="absolute -top-1.5 -right-1.5 h-3 w-3 text-kopi-gold animate-pulse" />
              </div>
            )}
          </div>
        </button>
      </div>
    </>
  );
}

/* ─── Main Page ─── */
export default function HomeClient({
  initialProducts,
  initialTestimonials,
  initialPromo,
  settings
}: {
  initialProducts: Product[],
  initialTestimonials: Testimonial[],
  initialPromo: Promo | null,
  settings: any
}) {
  const [products] = useState<Product[]>(initialProducts || []);
  const [testimonials] = useState<Testimonial[]>(initialTestimonials || []);
  const [promo] = useState<Promo | null>(initialPromo || null);

  const WA_NUMBER = settings?.phone?.replace(/\D/g, '') || "6281559649530";
  const WA_BASE = `https://wa.me/${WA_NUMBER}`;
  const WA_GENERAL = `${WA_BASE}?text=Halo, saya mau order kopi`;

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const targetId = href.substring(1);
          if (targetId) {
            const elem = document.getElementById(targetId);
            if (elem) {
              elem.scrollIntoView({ behavior: 'smooth' });
              window.history.replaceState(null, '', window.location.pathname);
            }
          }
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <SettingsContext.Provider value={settings}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <TrustSection />
          <BrandStorySection />
          <ProductShowcase />
          <KatalogSection products={products} />
          <PromoSection promo={promo} />
          <TestimonialsSection testimonials={testimonials} />
          <KontakSection />
        </main>
        <Footer />
        <FloatingAIChat />
      </div>
    </SettingsContext.Provider>
  );
}
