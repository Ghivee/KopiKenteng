"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, ChevronDown, Trash2 } from "lucide-react";
import { Konten, KONTEN_BAWAAN, rapikanKonten } from "@/lib/konten";
import { FORMULIR, Isian, NAMA_BAGIAN } from "@/lib/konten-form";
import { simpanKonten, unggahFoto } from "../../actions";
import { Galat, KEDUA, KOLOM, UTAMA, useSimpan } from "../components/ui";

const DRAF = "kk-draf-konten";
const KECIL = "inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border hover:bg-muted disabled:opacity-40";

function Foto({ id, nilai, ubah }: { id: string; nilai: string; ubah: (v: string) => void }) {
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");
  async function unggah(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) return setGalat("Ukuran foto paling besar 3 MB.");
    setSibuk(true);
    setGalat("");
    const data = new FormData();
    data.set("file", file);
    try {
      const hasil = await unggahFoto(data);
      if (hasil.url) ubah(hasil.url);
      else setGalat(hasil.error || "Foto gagal diunggah.");
    } catch {
      setGalat("Gagal terhubung ke server.");
    }
    setSibuk(false);
  }
  return (
    <div className="mt-2 flex flex-col gap-3 sm:flex-row">
      <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-xs text-muted-foreground">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {nilai ? <img src={nilai} alt="Pratinjau foto" className="h-full w-full object-cover" /> : "Tanpa foto"}
      </div>
      <div className="min-w-0 flex-1">
        <input id={id} value={nilai} onChange={(e) => ubah(e.target.value)} placeholder="https://… atau /images/…" className={`${KOLOM} !mt-0`} />
        <label className={`${KEDUA} mt-2 inline-flex cursor-pointer items-center`}>
          {sibuk ? "Mengunggah…" : "Unggah foto"}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={unggah} disabled={sibuk} className="sr-only" />
        </label>
        <Galat pesan={galat} />
      </div>
    </div>
  );
}

const kosong = (isi: Isian[]) => Object.fromEntries(isi.map((f) => [f.kunci, f.jenis === "daftar" || f.jenis === "baris" ? [] : f.jenis === "angka" ? 0 : ""]));

/* Menyusun kolom isian dari daftar di konten-form; berlaku juga untuk daftar bersarang. */
function Kolom({ f, nilai, ubah, id }: { f: Isian; nilai: any; ubah: (v: any) => void; id: string }) {
  if (f.jenis === "daftar" || f.jenis === "baris") {
    const daftar: any[] = nilai ?? [];
    const ganti = (i: number, v: any) => ubah(daftar.map((x, n) => (n === i ? v : x)));
    const pindah = (i: number, ke: number) => { const b = [...daftar]; [b[i], b[ke]] = [b[ke], b[i]]; ubah(b); };
    return (
      <fieldset>
        <legend className="text-sm font-semibold">{f.label}</legend>
        <ul className="mt-2 space-y-3">
          {daftar.map((x, i) => (
            <li key={i} className="rounded-lg border border-border p-3">
              <div className="flex items-center gap-2">
                <p className="flex-1 text-xs font-semibold text-muted-foreground">{f.satuan} {i + 1}</p>
                <button type="button" aria-label={`Naikkan ${f.satuan} ${i + 1}`} disabled={i === 0} onClick={() => pindah(i, i - 1)} className={KECIL}><ArrowUp aria-hidden="true" className="h-4 w-4" /></button>
                <button type="button" aria-label={`Turunkan ${f.satuan} ${i + 1}`} disabled={i === daftar.length - 1} onClick={() => pindah(i, i + 1)} className={KECIL}><ArrowDown aria-hidden="true" className="h-4 w-4" /></button>
                <button type="button" aria-label={`Hapus ${f.satuan} ${i + 1}`} onClick={() => ubah(daftar.filter((_, n) => n !== i))} className={`${KECIL} text-destructive`}><Trash2 aria-hidden="true" className="h-4 w-4" /></button>
              </div>
              {f.jenis === "daftar" ? (
                <div className="mt-2 space-y-3">{f.isi.map((s) => <Kolom key={s.kunci} f={s} id={`${id}-${i}-${s.kunci}`} nilai={x?.[s.kunci]} ubah={(v) => ganti(i, { ...x, [s.kunci]: v })} />)}</div>
              ) : <input aria-label={`${f.satuan} ${i + 1}`} value={x} onChange={(e) => ganti(i, e.target.value)} className={KOLOM} />}
            </li>
          ))}
        </ul>
        <button type="button" disabled={daftar.length >= 20} onClick={() => ubah([...daftar, f.jenis === "daftar" ? kosong(f.isi) : ""])} className={`${KEDUA} mt-3`}>Tambah {f.satuan}</button>
      </fieldset>
    );
  }
  if (f.jenis === "centang") {
    return (
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
        <input type="checkbox" checked={!!nilai} onChange={(e) => ubah(e.target.checked)} className="h-5 w-5" />{f.label}
      </label>
    );
  }
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">{f.label}</label>
      {f.jenis === "gambar" ? <Foto id={id} nilai={nilai ?? ""} ubah={ubah} />
        : f.jenis === "area" ? <textarea id={id} rows={3} value={nilai ?? ""} onChange={(e) => ubah(e.target.value)} className={KOLOM} />
        : f.jenis === "warna" ? <input id={id} type="color" value={nilai} onChange={(e) => ubah(e.target.value)} className="mt-2 block h-11 w-24 cursor-pointer rounded-lg border border-border bg-card p-1" />
        : f.jenis === "angka" ? <input id={id} type="number" min={0} max={100} step={0.1} value={nilai ?? 0} onChange={(e) => ubah(e.target.value === "" ? 0 : Number(e.target.value))} className={KOLOM} />
        : <input id={id} value={nilai ?? ""} onChange={(e) => ubah(e.target.value)} className={KOLOM} />}
      {f.bantuan && <p className="mt-1 text-xs text-muted-foreground">{f.bantuan}</p>}
    </div>
  );
}

export default function Editor({ awal }: { awal: Konten }) {
  const router = useRouter();
  const [tayang, setTayang] = useState(awal);
  const [draf, setDraf] = useState(awal);
  const [siap, setSiap] = useState(false);
  const [terbuka, setTerbuka] = useState("pembuka");
  const [lebar, setLebar] = useState<"desktop" | "hp">("hp");
  const [lihat, setLihat] = useState(false); // pratinjau di layar kecil
  const bingkai = useRef<HTMLIFrameElement>(null);
  const kotak = useRef<HTMLDivElement>(null);
  const [ukuran, setUkuran] = useState({ w: 400, h: 700 });
  const drafRef = useRef(draf);
  drafRef.current = draf;
  const { sibuk, galat, jalankan } = useSimpan();
  const beda = JSON.stringify(draf) !== JSON.stringify(tayang);

  // Draf disimpan di perangkat ini sampai dipasang atau dibuang.
  useEffect(() => {
    try { const s = localStorage.getItem(DRAF); if (s) setDraf(rapikanKonten(JSON.parse(s))); } catch { /* draf rusak diabaikan */ }
    setSiap(true);
  }, []);
  useEffect(() => {
    if (!siap) return;
    try { if (beda) localStorage.setItem(DRAF, JSON.stringify(draf)); else localStorage.removeItem(DRAF); } catch { /* penyimpanan penuh */ }
  }, [draf, beda, siap]);

  const kirim = (pesan: unknown) => bingkai.current?.contentWindow?.postMessage(pesan, location.origin);
  useEffect(() => { kirim({ jenis: "konten", data: draf }); }, [draf]);
  useEffect(() => {
    const terima = (e: MessageEvent) => { if (e.origin === location.origin && e.data?.jenis === "siap") kirim({ jenis: "konten", data: drafRef.current }); };
    window.addEventListener("message", terima);
    return () => window.removeEventListener("message", terima);
  }, []);
  useEffect(() => {
    const el = kotak.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setUkuran({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const bukaBagian = (id: string) => {
    setTerbuka(terbuka === id ? "" : id);
    kirim({ jenis: "gulir", id: id === "pembuka" ? "beranda" : id });
  };
  const ubahKunci = (bagian: string, kunci: string, v: unknown) => setDraf((d) => ({ ...d, [bagian]: { ...(d as any)[bagian], [kunci]: v } }));
  const pindah = (i: number, ke: number) => setDraf((d) => { const u = [...d.urutan]; [u[i], u[ke]] = [u[ke], u[i]]; return { ...d, urutan: u }; });

  async function pasang() {
    const bersih = rapikanKonten(draf);
    if (await jalankan(() => simpanKonten(bersih), "Perubahan sudah tayang")) { setTayang(bersih); setDraf(bersih); router.refresh(); }
  }
  function unduh() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(draf, null, 2)], { type: "application/json" }));
    a.download = "konten-kopi-kenteng.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  async function impor(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try { setDraf(rapikanKonten(JSON.parse(await file.text()))); } catch { alert("Berkas itu bukan berkas konten yang sah."); }
  }

  const lebarAsli = lebar === "hp" ? 390 : 1280;
  const skala = Math.min(1, ukuran.w / lebarAsli);
  const kartu = (id: string, judul: string, ket: string, isi: React.ReactNode) => (
    <section key={id} className="overflow-hidden rounded-xl border border-border bg-card">
      <h2>
        <button type="button" aria-expanded={terbuka === id} onClick={() => bukaBagian(id)} className="flex min-h-14 w-full items-center gap-3 px-4 text-left">
          <span className="flex-1"><span className="block font-semibold">{judul}</span><span className="block text-xs text-muted-foreground">{ket}</span></span>
          <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform ${terbuka === id ? "rotate-180" : ""}`} />
        </button>
      </h2>
      <AnimatePresence initial={false}>
        {terbuka === id && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
            <div className="space-y-4 border-t border-border p-4">{isi}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );

  return (
    <div className="space-y-4">
      <div className="sticky top-16 z-20 flex flex-wrap items-center gap-2 border-b border-border bg-background py-3 md:top-0">
        <div className="mr-auto">
          <h1 className="font-[family-name:var(--font-poppins)] text-xl font-semibold">Konten dan tampilan</h1>
          <p role="status" className={`text-xs ${beda ? "font-semibold text-accent" : "text-muted-foreground"}`}>{beda ? "Ada draf yang belum dipasang" : "Sama dengan yang tayang"}</p>
        </div>
        <button type="button" aria-pressed={lihat} onClick={() => setLihat(!lihat)} className={`${KEDUA} xl:hidden`}>{lihat ? "Kembali mengedit" : "Pratinjau"}</button>
        <button type="button" disabled={!beda || sibuk} onClick={() => { if (confirm("Buang semua perubahan yang belum dipasang?")) setDraf(tayang); }} className={KEDUA}>Buang draf</button>
        <button type="button" disabled={!beda || sibuk} onClick={pasang} className={UTAMA}>{sibuk ? "Memasang…" : "Pasang ke situs"}</button>
      </div>
      <Galat pesan={galat} />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <div className={`space-y-3 ${lihat ? "hidden xl:block" : ""}`}>
          {kartu("susunan", "Susunan halaman", "Urutkan dan sembunyikan bagian.", (
            <ul className="space-y-2">
              {draf.urutan.map((id, i) => (
                <li key={id} className="flex items-center gap-2">
                  <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3 text-sm">
                    <input type="checkbox" checked={draf.tampil[id as keyof Konten["tampil"]]} onChange={(e) => setDraf((d) => ({ ...d, tampil: { ...d.tampil, [id]: e.target.checked } }))} className="h-5 w-5" />
                    {NAMA_BAGIAN[id]}
                  </label>
                  <button type="button" aria-label={`Naikkan ${NAMA_BAGIAN[id]}`} disabled={i === 0} onClick={() => pindah(i, i - 1)} className={KECIL}><ArrowUp aria-hidden="true" className="h-4 w-4" /></button>
                  <button type="button" aria-label={`Turunkan ${NAMA_BAGIAN[id]}`} disabled={i === draf.urutan.length - 1} onClick={() => pindah(i, i + 1)} className={KECIL}><ArrowDown aria-hidden="true" className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          ))}
          {FORMULIR.map((b) => kartu(b.id, b.judul, b.ket, b.isian.map((f) => (
            <Kolom key={f.kunci} f={f} id={`${b.id}-${f.kunci}`} nilai={(draf as any)[b.id][f.kunci]} ubah={(v) => ubahKunci(b.id, f.kunci, v)} />
          ))))}
          <div className="flex flex-wrap gap-2 pt-2">
            <button type="button" onClick={unduh} className={KEDUA}>Unduh cadangan</button>
            <label className={`${KEDUA} inline-flex cursor-pointer items-center`}>Impor cadangan<input type="file" accept="application/json,.json" onChange={impor} className="sr-only" /></label>
            <button type="button" onClick={() => { if (confirm("Isi draf dengan teks dan warna bawaan?")) setDraf(rapikanKonten(KONTEN_BAWAAN)); }} className={KEDUA}>Isi bawaan</button>
          </div>
        </div>

        <aside aria-label="Pratinjau situs" className={`${lihat ? "" : "hidden xl:block"} xl:sticky xl:top-24 xl:self-start`}>
          <div className="mb-2 flex flex-wrap gap-2">
            {(["hp", "desktop"] as const).map((l) => <button key={l} type="button" aria-pressed={lebar === l} onClick={() => setLebar(l)} className={lebar === l ? UTAMA : KEDUA}>{l === "hp" ? "Ponsel" : "Desktop"}</button>)}
            <a href="/" target="_blank" rel="noopener noreferrer" className={`${KEDUA} inline-flex items-center`}>Buka situs</a>
          </div>
          <div ref={kotak} className="flex h-[calc(100dvh-13rem)] min-h-[420px] justify-center overflow-hidden rounded-xl border border-border bg-muted">
            <div style={{ width: lebarAsli * skala, height: ukuran.h }} className="overflow-hidden">
              <iframe ref={bingkai} title="Pratinjau situs" src="/?pratinjau=1" style={{ width: lebarAsli, height: ukuran.h / skala, transform: `scale(${skala})`, transformOrigin: "top left" }} className="border-0 bg-background" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
