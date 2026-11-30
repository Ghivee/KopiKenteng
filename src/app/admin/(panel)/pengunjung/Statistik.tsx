"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { hapusKunjungan } from "../../riwayat-actions";
import { Judul, KEDUA, TombolHapus, useSimpan } from "../components/ui";
import { unduhCsv, waktuWib } from "../components/unduh-csv";

const hariWib = (d: Date | string) => new Date(new Date(d).getTime() + 7 * 3600000).toISOString().slice(0, 10);
const NAMA: Record<string, string> = { buka: "Membuka halaman", pesan: "Menekan tombol pesan", tanya: "Bertanya ke asisten AI" };

function Peringkat({ judul, isi }: { judul: string; isi: (string | null)[] }) {
  const hitung = new Map<string, number>();
  for (const v of isi) hitung.set(v || "Tidak diketahui", (hitung.get(v || "Tidak diketahui") || 0) + 1);
  const urut = [...hitung].sort((a, b) => b[1] - a[1]).slice(0, 8);
  const maks = urut[0]?.[1] || 1;
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <h2 className="font-semibold">{judul}</h2>
      {urut.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">Belum ada.</p> : (
        <ul className="mt-3 space-y-2">
          {urut.map(([nama, n]) => (
            <li key={nama} className="text-sm">
              <div className="flex justify-between gap-3"><span className="truncate">{nama}</span><span className="tabular-nums text-muted-foreground">{n}</span></div>
              <div aria-hidden="true" className="mt-1 h-1.5 rounded-full bg-muted"><motion.div initial={{ width: 0 }} animate={{ width: `${(n / maks) * 100}%` }} transition={{ duration: 0.6 }} className="h-full rounded-full bg-kopi-gold" /></div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function Statistik({ data, kini }: { data: any[] | null; kini: string }) {
  const router = useRouter();
  const { jalankan } = useSimpan();
  const semua = data ?? [];
  const mundur = (n: number) => hariWib(new Date(new Date(kini).getTime() - n * 86400000));
  const buka = semua.filter((k) => k.kejadian === "buka");
  const sejak = (n: number) => buka.filter((k) => hariWib(k.waktu) >= mundur(n - 1)).length;
  const hari = Array.from({ length: 14 }, (_, i) => mundur(13 - i)).map((t) => ({ t, n: buka.filter((k) => hariWib(k.waktu) === t).length }));
  const puncak = Math.max(1, ...hari.map((h) => h.n));
  const angka: [string, number][] = [["Dibuka hari ini", sejak(1)], ["7 hari", sejak(7)], ["30 hari", sejak(30)], ["Tombol pesan (90 hari)", semua.filter((k) => k.kejadian === "pesan").length], ["Pertanyaan AI (90 hari)", semua.filter((k) => k.kejadian === "tanya").length]];

  return (
    <div className="space-y-6">
      <Judul judul="Pengunjung" ket="Tanpa alamat IP dan cookie pelacak. Kunjungan Anda saat masuk admin tidak dihitung. Disimpan 90 hari.">
        {semua.length > 0 && (
          <div className="flex gap-2">
            <button type="button" className={KEDUA} onClick={() => unduhCsv("pengunjung-kopi-kenteng.csv", [["waktu", "kejadian", "halaman", "rinci", "rujukan", "perangkat", "lokasi"], ...semua.map((k) => [waktuWib(k.waktu), k.kejadian, k.halaman, k.rinci, k.rujukan, k.perangkat, k.lokasi])])}>Unduh CSV</button>
            <TombolHapus nama="semua catatan pengunjung" onHapus={async () => { if (await jalankan(hapusKunjungan, "Catatan dihapus")) router.refresh(); }} />
          </div>
        )}
      </Judul>
      {data === null ? <p className="text-muted-foreground">Catatan belum bisa dibaca karena database belum tersambung.</p> : (
        <>
          {semua.length >= 5000 && <p className="text-sm text-muted-foreground">Hanya 5.000 catatan terbaru yang dihitung.</p>}
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {angka.map(([l, n]) => <div key={l} className="rounded-xl border border-border bg-card p-4"><dt className="text-xs text-muted-foreground">{l}</dt><dd className="mt-1 text-2xl font-semibold tabular-nums">{n}</dd></div>)}
          </dl>
          <section className="rounded-xl border border-border bg-card p-4">
            <h2 className="font-semibold">Halaman dibuka per hari, 14 hari</h2>
            <ul className="mt-4 flex h-40 items-end gap-1">
              {hari.map((h) => (
                <li key={h.t} title={`${h.t}: ${h.n}`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-[10px] tabular-nums text-muted-foreground">{h.n || ""}</span>
                  <motion.span aria-hidden="true" initial={{ height: 0 }} animate={{ height: `${(h.n / puncak) * 75}%` }} transition={{ duration: 0.6 }} className="w-full rounded-t bg-kopi-gold" />
                  <span className="text-[10px] text-muted-foreground"><span className="sr-only">{h.t}: {h.n} kunjungan, tanggal </span>{Number(h.t.slice(8))}</span>
                </li>
              ))}
            </ul>
          </section>
          <div className="grid gap-3 sm:grid-cols-2">
            <Peringkat judul="Produk yang ingin dipesan" isi={semua.filter((k) => k.kejadian === "pesan").map((k) => k.rinci)} />
            <Peringkat judul="Datang dari" isi={buka.map((k) => k.rujukan || "Langsung")} />
            <Peringkat judul="Perangkat" isi={buka.map((k) => k.perangkat)} />
            <Peringkat judul="Lokasi perkiraan" isi={buka.map((k) => k.lokasi)} />
          </div>
          <section>
            <h2 className="font-semibold">Terbaru</h2>
            {semua.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">Belum ada kunjungan tercatat.</p> : (
              <ul className="mt-2 divide-y divide-border border-y border-border">
                {semua.slice(0, 50).map((k) => (
                  <li key={k.id} className="py-3 text-sm">
                    <p>{NAMA[k.kejadian] || k.kejadian}{k.rinci ? `: ${k.rinci}` : ""} <span className="text-muted-foreground">({k.halaman})</span></p>
                    <p className="text-xs text-muted-foreground">{[waktuWib(k.waktu), k.perangkat, k.lokasi, k.rujukan].filter(Boolean).join(" · ")}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
