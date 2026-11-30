import prisma from "@/lib/prisma";
import { siapkanTabel } from "@/lib/tabel";
import { rapikanKonten } from "@/lib/konten";

// Isi halaman dari database; tanpa database memakai isi bawaan.
export async function bacaKonten() {
  if (!process.env.DATABASE_URL) return rapikanKonten(null);
  try {
    await siapkanTabel();
    const r = await prisma.kontenSitus.findUnique({ where: { id: "utama" } });
    return rapikanKonten(r?.data);
  } catch (error) {
    console.error("[bacaKonten]", error);
    return rapikanKonten(null);
  }
}
