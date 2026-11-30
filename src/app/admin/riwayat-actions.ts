'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/auth'
import { batasLama, catat } from '@/lib/riwayat'
import { siapkanTabel } from '@/lib/tabel'
import { rapikanKonten } from '@/lib/konten'

async function wajibAdmin() {
  if (!(await getSession())?.admin) throw new Error('Sesi Anda habis. Muat ulang halaman lalu masuk lagi.')
  await siapkanTabel()
}

export async function bacaRiwayat() {
  await wajibAdmin()
  return prisma.riwayat.findMany({ where: { waktu: { gt: batasLama() } }, orderBy: { id: 'desc' }, take: 500 })
}

export async function bacaKunjungan() {
  await wajibAdmin()
  return prisma.kunjungan.findMany({ where: { waktu: { gt: batasLama() } }, orderBy: { id: 'desc' }, take: 5000 })
}

export async function hapusKunjungan(): Promise<{ error?: string }> {
  try {
    await wajibAdmin()
    const r = await prisma.kunjungan.deleteMany({})
    await catat({ jenis: 'pengunjung', aksi: 'hapus', ringkasan: `Menghapus ${r.count} catatan pengunjung` })
    revalidatePath('/admin/pengunjung')
    return {}
  } catch (error: any) {
    return { error: error.message || 'Gagal menghapus.' }
  }
}

// Mengembalikan data ke keadaan sebelum satu catatan riwayat.
export async function pulihkan(id: number): Promise<{ error?: string }> {
  try {
    await wajibAdmin()
    const c = await prisma.riwayat.findUnique({ where: { id } })
    const lama = c?.sebelum as any
    if (!c || !lama) return { error: 'Catatan ini tidak bisa dipulihkan.' }
    let sekarang: unknown = null
    if (c.jenis === 'konten') {
      sekarang = (await prisma.kontenSitus.findUnique({ where: { id: 'utama' } }))?.data
      const data = rapikanKonten(lama)
      await prisma.kontenSitus.upsert({ where: { id: 'utama' }, update: { data, updatedAt: new Date() }, create: { id: 'utama', data } })
    } else if (c.jenis === 'produk') {
      const { id: pid, createdAt, updatedAt, ...d } = lama
      sekarang = await prisma.product.findUnique({ where: { id: pid } })
      await prisma.product.upsert({ where: { id: pid }, update: d, create: { id: pid, createdAt: new Date(createdAt), ...d } })
    } else if (c.jenis === 'testimoni') {
      const { id: tid, createdAt, updatedAt, ...d } = lama
      sekarang = await prisma.testimonial.findUnique({ where: { id: tid } })
      await prisma.testimonial.upsert({ where: { id: tid }, update: d, create: { id: tid, createdAt: new Date(createdAt), ...d } })
    } else if (c.jenis === 'promo') {
      const { id: pid, createdAt, updatedAt, ...d } = lama
      sekarang = await prisma.promo.findUnique({ where: { id: pid } })
      await prisma.promo.upsert({ where: { id: pid }, update: d, create: { id: pid, ...d } })
    } else if (c.jenis === 'info') {
      const { id: sid, updatedAt, ...d } = lama
      sekarang = await prisma.siteSettings.findUnique({ where: { id: 'global' } })
      await prisma.siteSettings.upsert({ where: { id: 'global' }, update: d, create: { id: 'global', ...d } })
    } else return { error: 'Catatan ini tidak bisa dipulihkan.' }
    await catat({ jenis: c.jenis, aksi: 'pulihkan', objek: c.objek, ringkasan: `Memulihkan keadaan sebelum: ${c.ringkasan}`, sebelum: sekarang, sesudah: lama })
    revalidatePath('/', 'layout')
    return {}
  } catch (error: any) {
    console.error(error)
    return { error: 'Gagal memulihkan. Periksa sambungan database.' }
  }
}
