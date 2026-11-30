"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export const KOLOM = "mt-2 min-h-11 w-full rounded-lg border border-border bg-card px-3 py-2 text-base";
export const UTAMA = "min-h-11 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60";
export const KEDUA = "min-h-11 rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted disabled:opacity-60";

export function Judul({ judul, ket, children }: { judul: string; ket: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold">{judul}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{ket}</p>
      </div>
      {children}
    </div>
  );
}

export function Kolom({ label, bantuan, area, ...props }: { label: string; bantuan?: string; area?: boolean } & React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = `f-${props.name}`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {area ? <textarea id={id} rows={3} className={KOLOM} {...props} /> : <input id={id} className={KOLOM} {...props} />}
      {bantuan && <p className="mt-1 text-xs text-muted-foreground">{bantuan}</p>}
    </div>
  );
}

/* Mengirim formulir tanpa mengosongkan isian bila gagal. */
export function useSimpan() {
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");
  const { toast } = useToast();
  const jalankan = async (kerja: () => Promise<{ error?: string }>, sukses: string) => {
    setSibuk(true);
    setGalat("");
    let hasil: { error?: string };
    try { hasil = await kerja(); } catch { hasil = { error: "Gagal terhubung ke server. Foto mungkin terlalu besar, atau koneksi terputus." }; }
    setSibuk(false);
    if (hasil.error) { setGalat(hasil.error); toast({ variant: "destructive", title: "Belum tersimpan", description: hasil.error }); return false; }
    toast({ title: sukses });
    return true;
  };
  return { sibuk, galat, setGalat, jalankan };
}

export function Galat({ pesan }: { pesan: string }) {
  return pesan ? <p role="alert" className="text-sm text-destructive">{pesan}</p> : null;
}

export function TombolHapus({ nama, onHapus }: { nama: string; onHapus: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><button type="button" className={`${KEDUA} text-destructive`}>Hapus<span className="sr-only"> {nama}</span></button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus {nama}?</AlertDialogTitle>
          <AlertDialogDescription>Data yang dihapus tidak bisa dikembalikan.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction onClick={onHapus} className="bg-destructive text-white hover:bg-destructive/90">Hapus</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
