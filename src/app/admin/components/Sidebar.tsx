"use client"

import { useState, useEffect } from "react";
import Link from "next/link";
import { Package, MessageSquare, Tag, LayoutDashboard, LogOut, Settings, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar on route change on mobile
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const links = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard", exact: true },
    { href: "/admin/products", icon: Package, label: "Produk" },
    { href: "/admin/testimonials", icon: MessageSquare, label: "Testimoni" },
    { href: "/admin/promo", icon: Tag, label: "Promo" },
    { href: "/admin/settings", icon: Settings, label: "Pengaturan" },
  ];

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between h-16 px-4 border-b border-border bg-card sticky top-0 z-30">
        <Link href="/admin" className="flex items-center gap-2.5">
          <img src="/images/logo.png" alt="Logo" className="w-7 h-7 rounded-full object-cover" />
          <h2 className="font-[family-name:var(--font-poppins)] font-semibold text-[15px] tracking-tight text-foreground">
            Kenteng Admin
          </h2>
        </Link>
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="p-2 -mr-2 text-muted-foreground hover:text-foreground"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      {/* Sidebar Content */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border flex flex-col shrink-0 min-h-[100dvh] transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header (Desktop) */}
        <div className="hidden md:flex h-16 items-center px-6 border-b border-border shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5">
            <img src="/images/logo.png" alt="Logo" className="w-7 h-7 rounded-full object-cover" />
            <h2 className="font-[family-name:var(--font-poppins)] font-semibold text-[15px] tracking-tight text-foreground">
              Kenteng Admin
            </h2>
          </Link>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto mt-4 md:mt-0">
          <div className="mb-4">
            <p className="px-3 text-[11px] uppercase tracking-widest font-semibold text-muted-foreground font-[family-name:var(--font-poppins)]">
              Menu Utama
            </p>
          </div>
          
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = link.exact ? pathname === link.href : pathname?.startsWith(link.href);
            return (
              <Link 
                key={link.href} 
                href={link.href} 
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium font-[family-name:var(--font-plus-jakarta)] group relative ${
                  isActive 
                    ? "text-foreground bg-muted/60" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-kopi-gold rounded-r-full" />
                )}
                <Icon className={`w-4 h-4 transition-colors ${isActive ? "text-kopi-gold" : "text-muted-foreground group-hover:text-foreground"}`} /> 
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Footer / Logout */}
        <div className="p-4 border-t border-border shrink-0">
          <Link 
            href="/" 
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-colors text-sm font-medium font-[family-name:var(--font-plus-jakarta)] group"
          >
            <LogOut className="w-4 h-4 transition-colors group-hover:text-red-500" /> 
            Kembali ke Web
          </Link>
        </div>
      </aside>
    </>
  )
}
