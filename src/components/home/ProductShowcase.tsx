"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Konten } from "@/lib/konten";
import Muncul, { LEMBUT } from "@/components/gerak/muncul";

const angka = (n: number) => n.toLocaleString("id-ID", { maximumFractionDigits: 1 });

export default function ProductShowcase({ data }: { data: Konten["karakter"] }) {
  const [pilih, setPilih] = useState(0);
  const jenis = data.jenis[Math.min(pilih, data.jenis.length - 1)];
  if (!jenis) return null;
  // Satu skala per kandungan untuk semua jenis, supaya batangnya bisa dibandingkan.
  const skala = (label: string) => Math.max(1, ...data.jenis.flatMap((j) => j.ukuran.filter((u) => u.label === label).map((u) => u.maks))) * 1.15;
  const kiri = pilih % 2 === 0;

  return (
    <section id="karakter" className="relative scroll-mt-16 overflow-hidden border-y border-border py-20 sm:py-28">
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" animate={{ background: `radial-gradient(50% 60% at ${kiri ? 15 : 85}% 50%, color-mix(in srgb, var(--merek-emas) 18%, transparent), transparent 70%)` }} transition={{ duration: 1.1, ease: LEMBUT }} />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Muncul className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-poppins)] text-3xl font-bold tracking-tight sm:text-4xl">{data.judul}</h2>
          <p className="mt-3 text-muted-foreground">{data.isi}</p>
          <div role="group" aria-label="Pilih jenis kopi" className="mt-8 inline-flex rounded-full border border-border bg-card p-1.5">
            {data.jenis.map((j, i) => (
              <button key={i} type="button" aria-pressed={i === pilih} onClick={() => setPilih(i)} className="relative min-h-11 min-w-28 rounded-full px-5 text-sm font-semibold">
                {i === pilih && <motion.span layoutId="pilihan-kopi" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 260, damping: 26 }} />}
                <span className={`relative ${i === pilih ? "text-primary-foreground" : "text-muted-foreground"}`}>{j.nama}</span>
              </button>
            ))}
          </div>
        </Muncul>

        <div className={`mt-14 flex flex-col items-center gap-12 md:gap-20 ${kiri ? "md:flex-row" : "md:flex-row-reverse"}`}>
          <motion.div layout transition={{ duration: 0.8, ease: LEMBUT }} className="relative h-64 w-64 shrink-0 sm:h-96 sm:w-96">
            <AnimatePresence mode="popLayout">
              <motion.div key={pilih} className="absolute inset-0" initial={{ opacity: 0, scale: 0.85, rotate: kiri ? -14 : 14 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.7, ease: LEMBUT }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {jenis.gambar && <img src={jenis.gambar} alt={jenis.judul} width={800} height={800} loading="lazy" className="h-full w-full rounded-full border border-border object-cover p-2 shadow-2xl" />}
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <motion.div layout transition={{ duration: 0.8, ease: LEMBUT }} className="w-full max-w-md">
            <AnimatePresence mode="wait">
              <motion.div key={pilih} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: LEMBUT }}>
                <h3 className="font-[family-name:var(--font-poppins)] text-3xl font-bold tracking-tight sm:text-4xl">{jenis.judul}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{jenis.isi}</p>
                <dl className="mt-7 space-y-5 rounded-2xl border border-border bg-card p-6">
                  {jenis.ukuran.map((u, i) => {
                    const s = skala(u.label);
                    return (
                      <div key={u.label}>
                        <div className="flex justify-between gap-3 text-sm">
                          <dt className="font-medium">{u.label}</dt>
                          <dd className="tabular-nums text-muted-foreground">{angka(u.min)} sampai {angka(u.maks)}%</dd>
                        </div>
                        <div aria-hidden="true" className="relative mt-2 h-2.5 overflow-hidden rounded-full bg-muted">
                          <motion.span className="absolute inset-y-0 rounded-full bg-kopi-gold" initial={{ left: 0, width: 0 }} animate={{ left: `${(u.min / s) * 100}%`, width: `${(Math.max(0.2, u.maks - u.min) / s) * 100}%` }} transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: LEMBUT }} />
                          <motion.span className="absolute inset-y-0 left-0 rounded-full bg-kopi-gold/25" initial={{ width: 0 }} animate={{ width: `${(u.min / s) * 100}%` }} transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: LEMBUT }} />
                        </div>
                      </div>
                    );
                  })}
                </dl>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
          {data.catatan}
          {data.sumber.filter((s) => s.url).map((s, i) => (
            <span key={i}> Sumber: <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">{s.nama || s.url}</a>.</span>
          ))}
        </p>
      </div>
    </section>
  );
}
