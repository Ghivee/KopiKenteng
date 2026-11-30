import Link from "next/link";
import { InfoToko } from "@/lib/toko";

export default function SiteFooter({ toko }: { toko: InfoToko }) {
  return (
    <footer className="bg-kopi-brown pb-24 pt-10 text-white sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-[family-name:var(--font-poppins)] font-semibold">Kopi Kenteng</p>
          <p className="mt-1 text-sm text-white/70">{toko.address}</p>
        </div>
        <nav aria-label="Informasi" className="flex flex-wrap gap-x-6 text-sm">
          <Link href="/syarat-ketentuan" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Syarat dan ketentuan</Link>
          <Link href="/privacy-policy" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Kebijakan privasi</Link>
        </nav>
      </div>
    </footer>
  );
}
