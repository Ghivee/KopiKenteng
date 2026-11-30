import Link from "next/link";
import { InfoToko, linkWa } from "@/lib/toko";
import type { Konten } from "@/lib/konten";

const T = "inline-flex min-h-9 items-center text-sm text-white/75 underline-offset-4 hover:text-white hover:underline";

export default function SiteFooter({ toko, konten }: { toko: InfoToko; konten: Konten }) {
  const nav = [["cerita", "Tentang Kami"], ["katalog", "Katalog"], ["testimoni", "Testimoni"], ["kontak", "Kontak"]].filter(([id]) => konten.tampil[id as keyof Konten["tampil"]]);
  const kolom = "font-[family-name:var(--font-poppins)] text-xs font-semibold uppercase tracking-widest text-white/60";
  return (
    <footer className="bg-kopi-brown pb-24 pt-14 text-white sm:pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo-mark.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
              <span className="font-[family-name:var(--font-poppins)] text-[15px] font-semibold">Kopi Kenteng</span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">{konten.footer.isi}</p>
          </div>
          <nav aria-label="Navigasi bawah">
            <p className={kolom}>Navigasi</p>
            <ul className="mt-3">{nav.map(([id, l]) => <li key={id}><Link href={`/#${id}`} className={T}>{l}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Informasi">
            <p className={kolom}>Informasi</p>
            <ul className="mt-3">
              <li><Link href="/faq" className={T}>FAQ</Link></li>
              <li><Link href="/syarat-ketentuan" className={T}>Syarat dan ketentuan</Link></li>
              <li><Link href="/privacy-policy" className={T}>Kebijakan privasi</Link></li>
            </ul>
          </nav>
          <div>
            <p className={kolom}>Sosial</p>
            <ul className="mt-3">
              <li><a href={`https://instagram.com/${toko.instagram}`} target="_blank" rel="noopener noreferrer" className={T}>@{toko.instagram}</a></li>
              <li><a href={linkWa(toko.phone, "Halo Kopi Kenteng.")} target="_blank" rel="noopener noreferrer" className={T}>WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Kopi Kenteng</p>
          <p>{konten.footer.penutup}</p>
        </div>
      </div>
    </footer>
  );
}
