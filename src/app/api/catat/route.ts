import { cookies } from "next/headers";
import prisma from "@/lib/prisma";
import { siapkanTabel } from "@/lib/tabel";
import { batasLama, lokasiDari, namaPerangkat } from "@/lib/riwayat";

const KEJADIAN = ["buka", "pesan", "tanya"];
const potong = (v: unknown, n: number) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").slice(0, n);

// Catatan pengunjung tanpa alamat IP dan tanpa cookie pelacak.
export async function POST(req: Request) {
  const jawab = new Response(null, { status: 204 });
  try {
    if (!process.env.DATABASE_URL) return jawab;
    const asalSitus = req.headers.get("origin");
    if (!asalSitus || new URL(asalSitus).host !== req.headers.get("host")) return jawab;
    const ua = req.headers.get("user-agent") || "";
    // Robot dan pemilik yang sedang masuk tidak dihitung.
    if (/bot|crawl|spider|preview|lighthouse|headless/i.test(ua) || (await cookies()).get("session")) return jawab;
    const isi = await req.json();
    if (!KEJADIAN.includes(isi?.kejadian)) return jawab;
    await siapkanTabel();
    // Batas kasar supaya tabel tidak bisa dibanjiri.
    if ((await prisma.kunjungan.count({ where: { waktu: { gt: new Date(Date.now() - 60000) } } })) > 200) return jawab;
    await prisma.kunjungan.create({ data: { kejadian: isi.kejadian, halaman: potong(isi.halaman, 100) || "/", rinci: potong(isi.rinci, 120) || null, rujukan: potong(isi.rujukan, 120) || null, perangkat: namaPerangkat(ua), lokasi: lokasiDari(req.headers) } });
    if (Math.random() < 0.02) await prisma.kunjungan.deleteMany({ where: { waktu: { lt: batasLama() } } });
  } catch (error) {
    console.error("[catat kunjungan]", error);
  }
  return jawab;
}
