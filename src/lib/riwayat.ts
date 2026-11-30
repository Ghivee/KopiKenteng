import { headers } from "next/headers";
import prisma from "@/lib/prisma";
import { siapkanTabel } from "@/lib/tabel";

export const SIMPAN_HARI = 90;
export const batasLama = () => new Date(Date.now() - SIMPAN_HARI * 86400000);

export function namaPerangkat(ua: string) {
  const sistem = /iPhone|iPad/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Mac OS/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "Lainnya";
  const peramban = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox|FxiOS/.test(ua) ? "Firefox" : /Chrome|CriOS/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "peramban lain";
  return `${sistem}, ${peramban}`;
}
export function lokasiDari(h: Headers) {
  const kota = h.get("x-vercel-ip-city");
  const negara = h.get("x-vercel-ip-country");
  let nama = kota || "";
  try { nama = decodeURIComponent(nama); } catch { /* biarkan apa adanya */ }
  return [nama, negara].filter(Boolean).join(", ") || null;
}
export async function asal() {
  const h = await headers();
  return {
    // x-real-ip diisi Vercel sendiri, tidak bisa dipalsukan pengunjung.
    ip: (h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0] || "").trim() || null,
    perangkat: namaPerangkat(h.get("user-agent") || ""),
    lokasi: lokasiDari(h),
  };
}

type Catatan = { jenis: string; aksi: string; objek?: string | null; ringkasan: string; sebelum?: unknown; sesudah?: unknown };
// Gagal mencatat tidak boleh menggagalkan pekerjaan admin.
export async function catat(c: Catatan) {
  try {
    await siapkanTabel();
    const json = (v: unknown) => (v == null ? undefined : JSON.parse(JSON.stringify(v)));
    await prisma.riwayat.create({ data: { ...c, sebelum: json(c.sebelum), sesudah: json(c.sesudah), ...(await asal()) } });
    await prisma.riwayat.deleteMany({ where: { waktu: { lt: batasLama() } } });
  } catch (error) {
    console.error("[catat]", error);
  }
}
export async function terlaluSeringGagal() {
  try {
    await siapkanTabel();
    const { ip } = await asal();
    if (!ip) return false;
    return (await prisma.riwayat.count({ where: { jenis: "masuk", aksi: "gagal", ip, waktu: { gt: new Date(Date.now() - 15 * 60000) } } })) >= 8;
  } catch {
    return false;
  }
}
