"use client";

import { useState } from "react";

// Pemberitahuan saat basis data tidak menjawab. Halaman tetap bisa dipakai.
export default function MaintenanceNotice() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div role="status" className="fixed bottom-4 left-4 right-20 z-[60] sm:right-auto sm:max-w-md flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 shadow-lg">
      <p>Sistem sedang dalam pemeliharaan. Sebagian data mungkin belum tersedia, pemesanan lewat WhatsApp tetap bisa dilakukan.</p>
      <button type="button" onClick={() => setOpen(false)} aria-label="Tutup pemberitahuan" className="shrink-0 font-bold">✕</button>
    </div>
  );
}
