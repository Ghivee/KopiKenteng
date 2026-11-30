import Link from "next/link";
import { InfoToko } from "@/lib/toko";
import SiteFooter from "./site-footer";
import { bacaKonten } from "@/lib/konten-server";

// Rangka halaman bacaan (syarat, privasi).
export default async function HalamanTeks({ judul, toko, bagian }: { judul: string; toko: InfoToko; bagian: { judul: string; isi: React.ReactNode }[] }) {
  const konten = await bacaKonten();
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
          <Link href="/" className="flex min-h-11 items-center gap-3 font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-mark.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full" />
            Kopi Kenteng
          </Link>
          <Link href="/#kopi" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Lihat kopi</Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12">
        <h1 className="font-[family-name:var(--font-poppins)] text-3xl font-semibold tracking-tight">{judul}</h1>
        {bagian.map((b) => (
          <section key={b.judul} className="mt-8">
            <h2 className="text-lg font-semibold">{b.judul}</h2>
            <div className="mt-2 space-y-2 leading-relaxed text-muted-foreground">{b.isi}</div>
          </section>
        ))}
      </main>
      <SiteFooter toko={toko} konten={konten} />
    </div>
  );
}
