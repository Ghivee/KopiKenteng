export const dynamic = 'force-dynamic'

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import Sidebar from "./components/Sidebar";
import Wadah from "./components/Wadah";

export const metadata: Metadata = { title: "Admin | Kopi Kenteng", robots: { index: false, follow: false } };

async function statusDatabase() {
  if (!process.env.DATABASE_URL) return "Database belum diatur: DATABASE_URL masih kosong.";
  try {
    // Gagal bila sambungan salah atau tabel belum ada.
    await prisma.product.count();
    await prisma.siteSettings.count();
    return null;
  } catch {
    return "Database tidak menjawab atau tabelnya belum lengkap.";
  }
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await getSession())) redirect("/admin/login");
  const masalah = await statusDatabase();

  return (
    <div className="flex min-h-[100dvh] flex-col bg-background md:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 py-8 md:px-10">
        <Wadah>
          {masalah && (
            <div role="alert" className="rounded-lg border border-destructive p-4 text-sm">
              <p className="font-semibold">{masalah}</p>
              <p className="mt-1 text-muted-foreground">Perubahan belum bisa disimpan. <Link href="/admin/bantuan" className="font-semibold text-accent underline underline-offset-4">Lihat cara memperbaikinya</Link>.</p>
            </div>
          )}
          {children}
        </Wadah>
      </main>
    </div>
  )
}
