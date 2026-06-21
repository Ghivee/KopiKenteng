"use client";

import React, { useEffect, useState, useRef } from "react";
import { useTheme } from "@/components/theme-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  Flame,
  Users,
  Star,
  MessageCircle,
  Quote,
} from "lucide-react";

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

/* ─── Constants ─── */
const WA_NUMBER = "6281559649530";
const WA_BASE = `https://wa.me/${WA_NUMBER}`;
const WA_GENERAL = `${WA_BASE}?text=Halo, saya mau order kopi`;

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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/* ─── Reveal Section Wrapper ─── */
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang Kami", href: "#brand-story" },
    { label: "Katalog", href: "#katalog" },
    { label: "Testimoni", href: "#testimonials" },
  ];

  const secondaryLinks = [
    { label: "FAQ", href: "#faq" },
    { label: "Syarat & Ketentuan", href: "#syarat" },
    { label: "Privacy Policy", href: "#privacy" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "navbar-scrolled bg-card/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#beranda" className="flex items-center gap-2 group">
            <img
              src="/images/logo.png"
              alt="Kopi Kenteng Logo"
              className="h-9 w-9 sm:h-11 sm:w-11 rounded-full object-cover ring-2 ring-kopi-gold/30 group-hover:ring-kopi-gold/60 transition-all"
            />
            <span
              className={`font-[family-name:var(--font-poppins)] font-bold text-lg sm:text-xl transition-colors ${
                scrolled ? "text-foreground" : "text-white"
              }`}
            >
              Kopi Kenteng
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-kopi-gold/10 hover:text-kopi-gold ${
                  scrolled
                    ? "text-foreground/80"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center gap-2 bg-kopi-wa hover:bg-kopi-wa/90 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              Pesan via WA
            </a>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`ml-2 p-2 rounded-lg transition-colors hover:bg-kopi-gold/10 ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`p-2 rounded-lg transition-colors ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-md border-t border-border shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-foreground/80 hover:bg-kopi-gold/10 hover:text-kopi-gold font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-border">
              {secondaryLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-kopi-wa hover:bg-kopi-wa/90 text-white font-semibold px-4 py-3 rounded-lg mt-3 transition-all"
            >
              <MessageCircle className="h-5 w-5" />
              Pesan via WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Biji kopi premium Kopi Kenteng"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="space-y-6 sm:space-y-8">
          <div className="space-y-4">
            <h1 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Kemurnian Biji Kopi Pilihan,{" "}
              <span className="text-kopi-gold italic">
                Langsung di Genggaman Anda
              </span>
            </h1>
            <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-[family-name:var(--font-plus-jakarta)]">
              Menghadirkan pengalaman ngopi otentik dengan biji kopi terbaik
              Nusantara. Dipanggang dengan dedikasi tinggi untuk secangkir
              kesempurnaan.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#katalog"
              className="inline-flex items-center gap-2 bg-kopi-gold hover:bg-kopi-gold-light text-kopi-brown font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
            >
              <Coffee className="h-5 w-5" />
              Lihat Varian Kopi
            </a>
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-kopi-wa hover:bg-kopi-wa/90 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
            >
              <MessageCircle className="h-5 w-5" />
              Pesan via WA
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#trust" className="text-white/50 hover:text-white/80 transition-colors">
          <ChevronRight className="h-6 w-6 rotate-90" />
        </a>
      </div>
    </section>
  );
}

/* ─── Trust Section ─── */
function TrustSection() {
  const trustItems = [
    {
      icon: MapPin,
      title: "100% Biji Kopi Banjarnegara",
      desc: "Sumber lokal jelas dari dataran tinggi Banjarnegara, Jawa Tengah",
    },
    {
      icon: Flame,
      title: "Disangrai Manual, Fresh per Batch",
      desc: "Proses roasting teliti untuk menjaga kualitas dan keaslian rasa",
    },
    {
      icon: Users,
      title: "Dipercaya Pelanggan Sekitar Kita",
      desc: "Kepercayaan dibangun dari kedekatan dan kejujuran",
    },
  ];

  return (
    <section id="trust" className="py-16 sm:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {trustItems.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-kopi-gold/40 transition-all hover:shadow-lg group"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-kopi-gold/10 flex items-center justify-center mb-4 group-hover:bg-kopi-gold/20 transition-colors">
                  <item.icon className="h-7 w-7 sm:h-8 sm:w-8 text-kopi-gold" />
                </div>
                <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-lg mb-2 text-foreground">
                  {item.title}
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
  return (
    <section id="brand-story" className="py-16 sm:py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative overflow-hidden rounded-2xl aspect-square lg:aspect-[4/3]">
              <img
                src="/images/brand-story.jpg"
                alt="Proses sangrai kopi Kopi Kenteng"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kopi-brown/40 to-transparent" />
            </div>

            {/* Text */}
            <div className="space-y-6">
              <div>
                <span className="text-kopi-gold font-semibold text-sm uppercase tracking-wider font-[family-name:var(--font-poppins)]">
                  Filosofi Kami
                </span>
                <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold mt-2 text-foreground">
                  Dedikasi Kami
                </h2>
              </div>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed font-[family-name:var(--font-plus-jakarta)]">
                Di Kopi Kenteng, kami percaya bahwa setiap cangkir kopi
                bercerita. Dari dataran tinggi yang sejuk hingga proses roasting
                yang teliti, kami menjaga warisan rasa untuk memastikan Anda
                menikmati kekayaan kopi Indonesia seutuhnya. Kesederhanaan yang
                dibalut dengan kehangatan premium.
              </p>

              {/* Owner Quote Block */}
              <blockquote className="relative pl-6 border-l-4 border-kopi-gold py-2">
                <Quote className="absolute -left-2 -top-2 h-6 w-6 text-kopi-gold/40 rotate-180" />
                <p className="italic text-foreground/80 text-base leading-relaxed font-[family-name:var(--font-plus-jakarta)]">
                  [Kutipan dari owner Kopi Kenteng — kalimat ini harus diisi
                  owner asli, AI/programmer jangan mengarang kutipan]
                </p>
                <footer className="mt-2 text-sm text-muted-foreground">
                  — Owner Kopi Kenteng
                </footer>
              </blockquote>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ─── Katalog Produk Section ─── */
function KatalogSection({ products }: { products: Product[] }) {
  return (
    <section id="katalog" className="py-16 sm:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold text-foreground">
              Koleksi Terpilih
            </h2>
            <p className="mt-3 text-muted-foreground text-base sm:text-lg font-[family-name:var(--font-plus-jakarta)]">
              Varian biji kopi unggulan untuk setiap selera.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, i) => (
            <RevealSection key={product.id}>
              <div className="product-card bg-card border border-border rounded-2xl overflow-hidden flex flex-col">
                {/* Product Image - ~60% of card */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                  {product.badge && (
                    <Badge className="absolute top-3 left-3 bg-kopi-gold text-kopi-brown font-semibold text-xs px-3 py-1">
                      {product.badge}
                    </Badge>
                  )}
                  <div className="absolute top-3 right-3">
                    <Badge
                      variant="outline"
                      className="bg-card/80 backdrop-blur-sm text-foreground text-xs"
                    >
                      {product.category}
                    </Badge>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-lg text-foreground mb-1">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 font-[family-name:var(--font-plus-jakarta)]">
                    {product.tastingNotes}
                  </p>

                  <div className="mt-auto flex items-center justify-between">
                    <div>
                      {product.price > 0 ? (
                        <p className="font-[family-name:var(--font-poppins)] font-bold text-lg text-foreground">
                          Rp {product.price.toLocaleString("id-ID")}
                        </p>
                      ) : (
                        <p className="text-sm text-muted-foreground italic">
                          Harga hubungi kami
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        {product.weightGram}g
                      </p>
                    </div>
                    <a
                      href={`${WA_BASE}?text=Halo Kopi Kenteng, saya mau pesan ${encodeURIComponent(
                        product.name
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-kopi-wa hover:bg-kopi-wa/90 text-white font-semibold px-4 py-2.5 rounded-lg text-sm transition-all hover:scale-105 active:scale-95"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Pesan
                    </a>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Placeholder notice */}
        <RevealSection>
          <div className="mt-8 p-4 rounded-xl bg-kopi-gold/10 border border-kopi-gold/20 text-center">
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-plus-jakarta)]">
              🛑 Data produk di atas adalah <strong>contoh placeholder</strong>.
              Nama produk, harga, dan tasting notes asli harus diminta ke owner
              Kopi Kenteng sebelum publish.
            </p>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ─── Promo Banner Section ─── */
function PromoSection({ promo }: { promo: Promo }) {
  if (!promo.active) return null;

  return (
    <section className="py-12 sm:py-16 bg-kopi-gold/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="bg-card border border-kopi-gold/30 rounded-2xl p-6 sm:p-8 text-center shadow-lg">
            <h3 className="font-[family-name:var(--font-poppins)] text-2xl sm:text-3xl font-bold text-foreground">
              {promo.title}
            </h3>
            <p className="mt-2 text-muted-foreground text-base sm:text-lg font-[family-name:var(--font-plus-jakarta)]">
              {promo.description}
            </p>
            {promo.validUntil && (
              <p className="mt-3 text-sm text-kopi-gold font-medium">
                Berlaku hingga {promo.validUntil}
              </p>
            )}
            <a
              href={WA_GENERAL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-kopi-wa hover:bg-kopi-wa/90 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle className="h-5 w-5" />
              Pesan Sekarang
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ─── Testimonials Section ─── */
function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const isPlaceholder = testimonials.some(
    (t) => t.name.includes("[") || t.quote.includes("[")
  );

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold text-foreground">
              Apa Kata Mereka
            </h2>
            <p className="mt-3 text-muted-foreground text-base sm:text-lg font-[family-name:var(--font-plus-jakarta)]">
              Testimoni dari pelanggan setia Kopi Kenteng.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t, i) => (
            <RevealSection key={i}>
              <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 flex flex-col h-full hover:shadow-lg transition-all">
                <Quote className="h-8 w-8 text-kopi-gold/30 mb-4 rotate-180" />
                <p className="text-foreground/80 text-base leading-relaxed flex-1 font-[family-name:var(--font-plus-jakarta)] italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="font-[family-name:var(--font-poppins)] font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{t.area}</p>
                  {t.rating && (
                    <div className="flex gap-0.5 mt-2">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star
                          key={j}
                          className="h-4 w-4 fill-kopi-gold text-kopi-gold"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </RevealSection>
          ))}
        </div>

        {isPlaceholder && (
          <RevealSection>
            <div className="mt-8 p-4 rounded-xl bg-kopi-gold/10 border border-kopi-gold/20 text-center">
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-plus-jakarta)]">
                🛑 Data testimoni di atas adalah <strong>placeholder</strong>.
                Testimoni asli harus diminta ke owner Kopi Kenteng sebelum
                publish.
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
  return (
    <section id="kontak" className="py-16 sm:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-poppins)] text-3xl sm:text-4xl font-bold text-foreground">
              Hubungi Kami
            </h2>
            <p className="mt-3 text-muted-foreground text-base sm:text-lg font-[family-name:var(--font-plus-jakarta)]">
              Kami siap melayani Anda setiap hari.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <RevealSection>
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-kopi-gold/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-kopi-gold" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-foreground">
                      Alamat
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1 font-[family-name:var(--font-plus-jakarta)]">
                      Banjarnegara, Jawa Tengah
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-kopi-gold/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-kopi-gold" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-foreground">
                      Jam Operasional
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1 font-[family-name:var(--font-plus-jakarta)]">
                      Senin–Minggu, 09.00–17.00 WIB
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-kopi-gold/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-kopi-gold" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-foreground">
                      WhatsApp
                    </h3>
                    <a
                      href={WA_GENERAL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-kopi-gold text-sm mt-1 hover:underline font-[family-name:var(--font-plus-jakarta)]"
                    >
                      +62 815-5964-9530
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-kopi-gold/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-kopi-gold" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-foreground">
                      Email
                    </h3>
                    <a
                      href="mailto:ghifariahmad212@gmail.com"
                      className="text-kopi-gold text-sm mt-1 hover:underline font-[family-name:var(--font-plus-jakarta)]"
                    >
                      ghifariahmad212@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-kopi-gold/10 flex items-center justify-center shrink-0">
                    <Instagram className="h-5 w-5 text-kopi-gold" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-poppins)] font-semibold text-foreground">
                      Instagram
                    </h3>
                    <a
                      href="https://instagram.com/kopikenteng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-kopi-gold text-sm mt-1 hover:underline font-[family-name:var(--font-plus-jakarta)]"
                    >
                      @kopikenteng
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-kopi-wa hover:bg-kopi-wa/90 text-white font-semibold px-6 py-3.5 rounded-xl text-base transition-all hover:scale-105 active:scale-95 w-full"
              >
                <MessageCircle className="h-5 w-5" />
                Chat via WhatsApp
              </a>
            </div>
          </RevealSection>

          {/* Google Maps */}
          <RevealSection>
            <div className="rounded-2xl overflow-hidden border border-border h-full min-h-[300px] sm:min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63274.07!2d109.65!3d-7.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7aa1234567890%3A0x1234567890abcdef!2sBanjarnegara%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "300px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Kopi Kenteng - Banjarnegara"
                className="w-full h-full"
              />
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  const year = typeof window !== "undefined" ? new Date().getFullYear() : 2024;

  return (
    <footer className="bg-kopi-brown dark:bg-kopi-dark text-white/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/images/logo.png"
                alt="Kopi Kenteng Logo"
                className="h-10 w-10 rounded-full object-cover ring-2 ring-kopi-gold/30"
              />
              <span className="font-[family-name:var(--font-poppins)] font-bold text-xl text-white">
                Kopi Kenteng
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed font-[family-name:var(--font-plus-jakarta)]">
              Kemurnian Biji Kopi Pilihan, Langsung di Genggaman Anda. Biji kopi
              premium asal Banjarnegara.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-[family-name:var(--font-poppins)] font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Tentang Kami", href: "#brand-story" },
                { label: "Katalog", href: "#katalog" },
                { label: "Testimoni", href: "#testimonials" },
                { label: "Kontak", href: "#kontak" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-kopi-gold text-sm transition-colors font-[family-name:var(--font-plus-jakarta)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-[family-name:var(--font-poppins)] font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Informasi
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#faq"
                  className="text-white/60 hover:text-kopi-gold text-sm transition-colors font-[family-name:var(--font-plus-jakarta)]"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#syarat"
                  className="text-white/60 hover:text-kopi-gold text-sm transition-colors font-[family-name:var(--font-plus-jakarta)]"
                >
                  Syarat & Ketentuan
                </a>
              </li>
              <li>
                <a
                  href="#privacy"
                  className="text-white/60 hover:text-kopi-gold text-sm transition-colors font-[family-name:var(--font-plus-jakarta)]"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[family-name:var(--font-poppins)] font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Hubungi Kami
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://instagram.com/kopikenteng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-kopi-gold text-sm transition-colors inline-flex items-center gap-2 font-[family-name:var(--font-plus-jakarta)]"
                >
                  <Instagram className="h-4 w-4" />
                  @kopikenteng
                </a>
              </li>
              <li>
                <a
                  href="mailto:ghifariahmad212@gmail.com"
                  className="text-white/60 hover:text-kopi-gold text-sm transition-colors inline-flex items-center gap-2 font-[family-name:var(--font-plus-jakarta)]"
                >
                  <Mail className="h-4 w-4" />
                  ghifariahmad212@gmail.com
                </a>
              </li>
              <li>
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-kopi-gold text-sm transition-colors inline-flex items-center gap-2 font-[family-name:var(--font-plus-jakarta)]"
                >
                  <Phone className="h-4 w-4" />
                  +62 815-5964-9530
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm font-[family-name:var(--font-plus-jakarta)]">
            &copy; {year} Kopi Kenteng. Cultivating Excellence.
          </p>
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-kopi-wa/20 hover:bg-kopi-wa/30 text-kopi-wa text-sm px-4 py-2 rounded-lg transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Pesan via WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ─── Floating WhatsApp Button ─── */
function FloatingWA() {
  return (
    <a
      href={WA_GENERAL}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-kopi-wa hover:bg-kopi-wa/90 text-white rounded-full shadow-xl transition-all hover:scale-110 active:scale-95"
      aria-label="Chat via WhatsApp"
    >
      <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}

/* ─── Main Page ─── */
export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [promo, setPromo] = useState<Promo>({
    active: false,
    title: "",
    description: "",
    validUntil: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [prodRes, testRes, promoRes] = await Promise.all([
          fetch("/api/data?type=products"),
          fetch("/api/data?type=testimonials"),
          fetch("/api/data?type=promo"),
        ]);

        if (cancelled) return;
        if (prodRes.ok) setProducts(await prodRes.json());
        if (testRes.ok) setTestimonials(await testRes.json());
        if (promoRes.ok) setPromo(await promoRes.json());
      } catch {
        if (!cancelled) {
          setProducts([]);
          setTestimonials([]);
          setPromo({ active: false, title: "", description: "", validUntil: null });
        }
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustSection />
        <BrandStorySection />
        <KatalogSection products={products} />
        <PromoSection promo={promo} />
        <TestimonialsSection testimonials={testimonials} />
        <KontakSection />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}
