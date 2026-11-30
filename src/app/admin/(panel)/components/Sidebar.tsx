"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { keluar } from "../../keluar";

const MENU = [
  { href: "/admin", label: "Beranda admin" },
  { href: "/admin/konten", label: "Konten dan tampilan" },
  { href: "/admin/products", label: "Produk" },
  { href: "/admin/promo", label: "Promo" },
  { href: "/admin/testimonials", label: "Testimoni" },
  { href: "/admin/settings", label: "Info toko" },
  { href: "/admin/pengunjung", label: "Pengunjung" },
  { href: "/admin/riwayat", label: "Riwayat" },
  { href: "/admin/bantuan", label: "Bantuan" },
];

export default function Sidebar() {
  const path = usePathname();
  const [buka, setBuka] = useState(false);
  useEffect(() => setBuka(false), [path]);
  const aktif = (href: string) => (href === "/admin" ? path === href : path?.startsWith(href));

  return (
    <header onKeyDown={(e) => e.key === "Escape" && setBuka(false)} className="sticky top-0 z-30 border-b border-border bg-card md:h-[100dvh] md:w-60 md:overflow-y-auto md:shrink-0 md:border-b-0 md:border-r">
      <div className="flex h-16 items-center justify-between px-5">
        <Link href="/admin" className="flex min-h-11 items-center gap-3 font-semibold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-mark.jpg" alt="" width={32} height={32} className="h-8 w-8 rounded-full" />
          Kopi Kenteng
        </Link>
        <button type="button" onClick={() => setBuka(!buka)} aria-expanded={buka} aria-controls="menu-admin" className="min-h-11 rounded-lg border border-border px-4 text-sm font-medium md:hidden">{buka ? "Tutup" : "Menu"}</button>
      </div>
      <div id="menu-admin" className={`${buka ? "block" : "hidden"} px-3 pb-4 md:block`}>
        <nav aria-label="Menu admin">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} aria-current={aktif(m.href) ? "page" : undefined} className={`relative flex min-h-11 items-center rounded-lg px-3 text-sm ${aktif(m.href) ? "font-semibold text-primary-foreground" : "transition-transform hover:translate-x-0.5 hover:bg-muted"}`}>
              {aktif(m.href) && <motion.span layoutId="menu-aktif" className="absolute inset-0 rounded-lg bg-primary" transition={{ type: "spring", stiffness: 320, damping: 30 }} />}
              <span className="relative">{m.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-4 border-t border-border pt-3">
          <a href="/" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-muted">Lihat situs (tab baru)</a>
          <form action={keluar}>
            <button type="submit" className="flex min-h-11 w-full items-center rounded-lg px-3 text-left text-sm font-medium text-destructive hover:bg-muted">Keluar</button>
          </form>
        </div>
      </div>
    </header>
  );
}
