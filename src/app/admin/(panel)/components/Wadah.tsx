"use client";

import { usePathname } from "next/navigation";

// Halaman konten memerlukan lebar penuh untuk pratinjau.
export default function Wadah({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return <div className={`mx-auto space-y-8 ${path === "/admin/konten" ? "max-w-[1400px]" : "max-w-3xl"}`}>{children}</div>;
}
