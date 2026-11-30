// Unduh tabel sebagai CSV. Sel yang diawali tanda rumus diberi petik supaya tidak dijalankan Excel.
export function unduhCsv(nama: string, baris: (string | number | null | undefined)[][]) {
  const sel = (v: unknown) => { let t = String(v ?? ""); if (/^[=+\-@]/.test(t)) t = "'" + t; return `"${t.replace(/"/g, '""')}"`; };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + baris.map((b) => b.map(sel).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
  a.download = nama;
  a.click();
  URL.revokeObjectURL(a.href);
}
export const waktuWib = (d: Date | string) => new Date(d).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) + " WIB";
