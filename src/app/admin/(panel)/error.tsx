"use client";

export default function Galat({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="space-y-3">
      <h1 className="text-xl font-semibold">Halaman gagal dimuat</h1>
      <p className="text-muted-foreground">Periksa koneksi internet, lalu coba lagi. Bila tetap gagal, buka halaman Bantuan.</p>
      <button type="button" onClick={reset} className="min-h-11 rounded-lg bg-primary px-5 font-semibold text-primary-foreground">Coba lagi</button>
    </div>
  );
}
