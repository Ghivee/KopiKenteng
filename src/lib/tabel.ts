import prisma from "@/lib/prisma";

// Tabel tambahan dibuat sendiri saat pertama dipakai (hanya menambah). Susunannya sama dengan prisma/schema.prisma.
export const DDL = [
  `CREATE TABLE IF NOT EXISTS "KontenSitus" ("id" TEXT NOT NULL, "data" JSONB NOT NULL, "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "KontenSitus_pkey" PRIMARY KEY ("id"))`,
  `CREATE TABLE IF NOT EXISTS "Riwayat" ("id" SERIAL NOT NULL, "waktu" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "jenis" TEXT NOT NULL, "aksi" TEXT NOT NULL, "objek" TEXT, "ringkasan" TEXT NOT NULL, "sebelum" JSONB, "sesudah" JSONB, "ip" TEXT, "perangkat" TEXT, "lokasi" TEXT, CONSTRAINT "Riwayat_pkey" PRIMARY KEY ("id"))`,
  `CREATE INDEX IF NOT EXISTS "Riwayat_waktu_idx" ON "Riwayat"("waktu")`,
  `CREATE TABLE IF NOT EXISTS "Kunjungan" ("id" SERIAL NOT NULL, "waktu" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "kejadian" TEXT NOT NULL, "halaman" TEXT NOT NULL, "rinci" TEXT, "rujukan" TEXT, "perangkat" TEXT, "lokasi" TEXT, CONSTRAINT "Kunjungan_pkey" PRIMARY KEY ("id"))`,
  `CREATE INDEX IF NOT EXISTS "Kunjungan_waktu_idx" ON "Kunjungan"("waktu")`,
  // Tertutup untuk kunci publik Supabase; aplikasi memakai sambungan database sehingga tidak terpengaruh.
  `ALTER TABLE "KontenSitus" ENABLE ROW LEVEL SECURITY`,
  `ALTER TABLE "Riwayat" ENABLE ROW LEVEL SECURITY`,
  `ALTER TABLE "Kunjungan" ENABLE ROW LEVEL SECURITY`,
];

let siap: Promise<void> | null = null;
export function siapkanTabel() {
  if (!siap) {
    siap = (async () => { for (const s of DDL) await prisma.$executeRawUnsafe(s); })();
    siap.catch(() => { siap = null; });
  }
  return siap;
}
