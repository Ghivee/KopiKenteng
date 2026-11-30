"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { pulihkan } from "../../riwayat-actions";
import { Judul, KEDUA, useSimpan } from "../components/ui";
import { unduhCsv, waktuWib } from "../components/unduh-csv";

const SARING = [["", "Semua"], ["perubahan", "Perubahan"], ["masuk", "Log masuk"]];
const BISA = ["konten", "produk", "testimoni", "promo", "info"];

// Daftar perbedaan antara dua keadaan, per kolom.
function perbedaan(a: any, b: any, awalan = ""): [string, string, string][] {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  const objek = (v: any) => v && typeof v === "object";
  if (objek(a) || objek(b)) {
    return [...new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})])].filter((k) => !["createdAt", "updatedAt", "id"].includes(k))
      .flatMap((k) => perbedaan(a?.[k], b?.[k], awalan ? `${awalan} › ${k}` : k));
  }
  const tulis = (v: any) => (v === undefined || v === null || v === "" ? "(kosong)" : v === true ? "ya" : v === false ? "tidak" : String(v));
  return [[awalan, tulis(a), tulis(b)]];
}

export default function Daftar({ data }: { data: any[] | null }) {
  const [saring, setSaring] = useState("");
  const router = useRouter();
  const { sibuk, jalankan } = useSimpan();
  const tampil = (data ?? []).filter((r) => !saring || (saring === "masuk" ? r.jenis === "masuk" : r.jenis !== "masuk"));

  return (
    <div className="space-y-6">
      <Judul judul="Riwayat" ket="Semua perubahan dan log masuk admin, disimpan 90 hari.">
        {tampil.length > 0 && (
          <button type="button" className={KEDUA} onClick={() => unduhCsv("riwayat-kopi-kenteng.csv", [["waktu", "jenis", "aksi", "keterangan", "ip", "perangkat", "lokasi"], ...tampil.map((r) => [waktuWib(r.waktu), r.jenis, r.aksi, r.ringkasan, r.ip, r.perangkat, r.lokasi])])}>Unduh CSV</button>
        )}
      </Judul>
      <div role="group" aria-label="Saring riwayat" className="flex flex-wrap gap-2">
        {SARING.map(([k, l]) => <button key={k} type="button" aria-pressed={saring === k} onClick={() => setSaring(k)} className={`${KEDUA} ${saring === k ? "bg-primary text-primary-foreground hover:bg-primary" : ""}`}>{l}</button>)}
      </div>
      {data === null ? <p className="text-muted-foreground">Riwayat belum bisa dibaca karena database belum tersambung.</p>
        : tampil.length === 0 ? <p className="text-muted-foreground">Belum ada catatan.</p> : (
        <ol className="divide-y divide-border border-y border-border">
          {tampil.map((r) => {
            const beda = r.sebelum || r.sesudah ? perbedaan(r.sebelum, r.sesudah).slice(0, 40) : [];
            return (
              <li key={r.id} className="py-4">
                <div className="flex flex-wrap items-start gap-3">
                  <div className="min-w-52 flex-1">
                    <p className={`font-medium ${r.aksi === "gagal" ? "text-destructive" : ""}`}>{r.ringkasan}</p>
                    <p className="text-xs text-muted-foreground">{waktuWib(r.waktu)} · {[r.perangkat, r.lokasi, r.ip].filter(Boolean).join(" · ")}</p>
                  </div>
                  {BISA.includes(r.jenis) && r.sebelum && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild><button type="button" disabled={sibuk} className={KEDUA}>Pulihkan</button></AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Kembalikan ke sebelum perubahan ini?</AlertDialogTitle>
                          <AlertDialogDescription>{r.jenis === "konten" ? "Seluruh konten halaman kembali ke keadaan sebelum pemasangan itu." : "Data kembali ke keadaan sebelum perubahan itu."} Pemulihan ini juga tercatat dan bisa dibatalkan dari sini.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Batal</AlertDialogCancel>
                          <AlertDialogAction onClick={async () => { if (await jalankan(() => pulihkan(r.id), "Sudah dipulihkan")) router.refresh(); }}>Pulihkan</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
                {beda.length > 0 && (
                  <details className="mt-2">
                    <summary className="min-h-8 text-sm font-semibold text-accent">Lihat rincian ({beda.length})</summary>
                    <dl className="mt-2 space-y-2 text-sm">
                      {beda.map(([k, a, b]) => (
                        <div key={k} className="break-words rounded-lg bg-muted p-3">
                          <dt className="text-xs font-semibold">{k}</dt>
                          <dd className="text-muted-foreground line-through">{a}</dd>
                          <dd>{b}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
