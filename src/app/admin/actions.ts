'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'
import { getSession } from '@/lib/auth'
import { nomorWa } from '@/lib/toko'
import { catat } from '@/lib/riwayat'
import { siapkanTabel } from '@/lib/tabel'
import { rapikanKonten } from '@/lib/konten'

// Server action bisa dipanggil dari alamat mana pun, jadi tiap perubahan memeriksa sesi sendiri.
async function requireAdmin() {
  const session = await getSession()
  if (!session?.admin) throw new Error('Sesi Anda habis. Muat ulang halaman lalu masuk lagi.')
}

type Hasil = { error?: string; success?: boolean }

type Jejak = { jenis: string; aksi: string; objek?: string | null; ringkasan: string; sebelum?: unknown; sesudah?: unknown }

// Menjalankan perubahan: periksa sesi, simpan, catat ke riwayat, segarkan halaman, dan ubah galat jadi kalimat yang bisa dipahami.
async function ubah(kerja: () => Promise<Jejak>): Promise<Hasil> {
  try {
    await requireAdmin()
    await catat(await kerja())
    revalidatePath('/', 'layout')
    return { success: true }
  } catch (error: any) {
    console.error(error)
    if (error instanceof z.ZodError) return { error: error.issues[0]?.message || 'Periksa lagi isian Anda.' }
    if (String(error?.name).startsWith('Prisma')) {
      return { error: error?.code === 'P2025' ? 'Data ini sudah tidak ada. Muat ulang halaman.' : 'Gagal menyimpan ke database. Periksa sambungan database (lihat Bantuan).' }
    }
    return { error: error?.message || 'Terjadi kesalahan. Coba lagi.' }
  }
}

const teks = (nama: string, maks = 200) => z.string({ error: `${nama} wajib diisi` }).trim().min(1, `${nama} wajib diisi`).max(maks, `${nama} terlalu panjang`)
const angka = (nama: string) => z.string().trim().min(1, `${nama} wajib diisi`).transform(Number).pipe(z.number({ error: `${nama} harus angka` }).int(`${nama} harus angka bulat`).min(0, `${nama} tidak boleh negatif`).max(100_000_000, `${nama} terlalu besar`))
const isian = (f: FormData, k: string) => String(f.get(k) ?? '')

const ProductSchema = z.object({
  name: teks('Nama produk', 120),
  category: teks('Jenis', 60),
  tastingNotes: teks('Catatan rasa', 400),
  price: angka('Harga'),
  weightGram: angka('Berat'),
  badge: z.string().trim().max(30, 'Label terlalu panjang').transform((v) => v || null),
  available: z.boolean(),
})

// -- Foto --
const JENIS_FOTO: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

async function simpanFoto(file: File) {
  if (!JENIS_FOTO[file.type]) throw new Error('Foto harus JPG, PNG, atau WebP.')
  if (file.size > 3 * 1024 * 1024) throw new Error('Ukuran foto paling besar 3 MB.')
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  // Dibuat saat dipakai: tanpa variabel Supabase, halaman lain tetap berjalan.
  if (!url || !key) throw new Error('Unggah foto belum aktif: NEXT_PUBLIC_SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum diisi.')
  const supabase = createClient(url, key)
  const nama = `products/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${JENIS_FOTO[file.type]}`
  const { error } = await supabase.storage.from('images').upload(nama, Buffer.from(await file.arrayBuffer()), { contentType: file.type, upsert: false })
  if (error) {
    console.error('Supabase Storage error:', error)
    throw new Error('Foto gagal diunggah. Pastikan bucket "images" ada di Supabase.')
  }
  return supabase.storage.from('images').getPublicUrl(nama).data.publicUrl
}

async function dataProduk(formData: FormData) {
  const data = ProductSchema.parse({
    name: isian(formData, 'name'), category: isian(formData, 'category'), tastingNotes: isian(formData, 'tastingNotes'),
    price: isian(formData, 'price'), weightGram: isian(formData, 'weightGram'), badge: isian(formData, 'badge'),
    available: formData.get('available') === 'on',
  })
  let image = isian(formData, 'image').trim()
  if (image && !/^(https:\/\/|\/)/.test(image)) throw new Error('Alamat foto harus diawali https:// atau /')
  const file = formData.get('imageFile')
  if (file instanceof File && file.size > 0) image = await simpanFoto(file)
  return { ...data, image }
}

// -- Products --
export async function getProducts() {
  try {
    return await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
  } catch (error) {
    console.error('[getProducts] DB error:', error)
    return []
  }
}
export async function createProduct(formData: FormData) {
  return ubah(async () => {
    const r = await prisma.product.create({ data: await dataProduk(formData) })
    return { jenis: 'produk', aksi: 'tambah', objek: r.id, ringkasan: `Menambah produk ${r.name}`, sesudah: r }
  })
}
export async function updateProduct(id: string, formData: FormData) {
  return ubah(async () => {
    const sebelum = await prisma.product.findUnique({ where: { id } })
    const r = await prisma.product.update({ where: { id }, data: await dataProduk(formData) })
    return { jenis: 'produk', aksi: 'ubah', objek: id, ringkasan: `Mengubah produk ${r.name}`, sebelum, sesudah: r }
  })
}
export async function setProductAvailable(id: string, available: boolean) {
  return ubah(async () => {
    const sebelum = await prisma.product.findUnique({ where: { id } })
    const r = await prisma.product.update({ where: { id }, data: { available: available === true } })
    return { jenis: 'produk', aksi: 'stok', objek: id, ringkasan: `${r.name} ditandai ${r.available ? 'tersedia' : 'habis'}`, sebelum, sesudah: r }
  })
}
export async function deleteProduct(id: string) {
  return ubah(async () => {
    const r = await prisma.product.delete({ where: { id } })
    return { jenis: 'produk', aksi: 'hapus', objek: id, ringkasan: `Menghapus produk ${r.name}`, sebelum: r }
  })
}

// -- Testimonials --
const TestimonialSchema = z.object({
  name: teks('Nama', 80),
  area: teks('Kota', 80),
  quote: teks('Isi testimoni', 600),
  rating: z.string().transform((v) => (v ? Number(v) : null)).pipe(z.number().int().min(1).max(5, 'Nilai 1 sampai 5').nullable()),
})
const dataTestimoni = (f: FormData) => TestimonialSchema.parse({ name: isian(f, 'name'), area: isian(f, 'area'), quote: isian(f, 'quote'), rating: isian(f, 'rating') })

export async function getTestimonials() {
  try {
    return await prisma.testimonial.findMany({ orderBy: { createdAt: 'desc' } })
  } catch (error) {
    console.error('[getTestimonials] DB error:', error)
    return []
  }
}
export async function createTestimonial(formData: FormData) {
  return ubah(async () => {
    const r = await prisma.testimonial.create({ data: dataTestimoni(formData) })
    return { jenis: 'testimoni', aksi: 'tambah', objek: r.id, ringkasan: `Menambah testimoni ${r.name}`, sesudah: r }
  })
}
export async function updateTestimonial(id: string, formData: FormData) {
  return ubah(async () => {
    const sebelum = await prisma.testimonial.findUnique({ where: { id } })
    const r = await prisma.testimonial.update({ where: { id }, data: dataTestimoni(formData) })
    return { jenis: 'testimoni', aksi: 'ubah', objek: id, ringkasan: `Mengubah testimoni ${r.name}`, sebelum, sesudah: r }
  })
}
export async function deleteTestimonial(id: string) {
  return ubah(async () => {
    const r = await prisma.testimonial.delete({ where: { id } })
    return { jenis: 'testimoni', aksi: 'hapus', objek: id, ringkasan: `Menghapus testimoni ${r.name}`, sebelum: r }
  })
}

// -- Promo --
export async function getPromo() {
  try {
    return await prisma.promo.findFirst()
  } catch (error) {
    console.error('[getPromo] DB error:', error)
    return null
  }
}
export async function upsertPromo(formData: FormData) {
  return ubah(async () => {
    const data = z.object({
      active: z.boolean(),
      title: z.string().trim().max(80, 'Judul terlalu panjang'),
      description: z.string().trim().max(300, 'Keterangan terlalu panjang'),
      validUntil: z.string().trim().max(60).transform((v) => v || null),
    }).refine((p) => !p.active || (p.title && p.description), 'Isi judul dan keterangan sebelum promo ditayangkan.')
      .parse({ active: formData.get('active') === 'on', title: isian(formData, 'title'), description: isian(formData, 'description'), validUntil: isian(formData, 'validUntil') })
    const lama = await prisma.promo.findFirst()
    const r = lama ? await prisma.promo.update({ where: { id: lama.id }, data }) : await prisma.promo.create({ data })
    return { jenis: 'promo', aksi: lama ? 'ubah' : 'tambah', objek: r.id, ringkasan: r.active ? `Menayangkan promo ${r.title}` : 'Menyimpan promo (tidak tayang)', sebelum: lama, sesudah: r }
  })
}

// -- Site Settings --
export async function getSiteSettings() {
  try {
    return await prisma.siteSettings.upsert({ where: { id: 'global' }, update: {}, create: { id: 'global', storyQuote: '' } })
  } catch (error) {
    console.error('[getSiteSettings] DB error:', error)
    return null
  }
}
export async function updateSiteSettings(formData: FormData) {
  return ubah(async () => {
    const data = z.object({
      phone: teks('Nomor WhatsApp', 30).refine((v) => /^62\d{8,13}$/.test(nomorWa(v)), 'Nomor WhatsApp tidak lengkap. Contoh: 0815 1234 5678'),
      email: z.string().trim().pipe(z.email('Email tidak valid')),
      instagram: teks('Instagram', 60).transform((v) => v.replace(/^@/, '')),
      hours: teks('Jam buka', 100),
      address: teks('Alamat', 300),
    }).parse(Object.fromEntries(['phone', 'email', 'instagram', 'hours', 'address'].map((k) => [k, isian(formData, k)])))
    const sebelum = await prisma.siteSettings.findUnique({ where: { id: 'global' } })
    const r = await prisma.siteSettings.upsert({ where: { id: 'global' }, update: data, create: { id: 'global', storyQuote: '', ...data } })
    return { jenis: 'info', aksi: 'ubah', objek: 'global', ringkasan: 'Mengubah info toko', sebelum, sesudah: r }
  })
}

// -- Konten dan tampilan --
export async function simpanKonten(konten: unknown) {
  return ubah(async () => {
    if (JSON.stringify(konten ?? null).length > 150_000) throw new Error('Isi terlalu besar.')
    const data = rapikanKonten(konten)
    await siapkanTabel()
    const lama = await prisma.kontenSitus.findUnique({ where: { id: 'utama' } })
    const sebelum = rapikanKonten(lama?.data)
    await prisma.kontenSitus.upsert({ where: { id: 'utama' }, update: { data, updatedAt: new Date() }, create: { id: 'utama', data } })
    const berubah = Object.keys(data).filter((k) => JSON.stringify((data as any)[k]) !== JSON.stringify((sebelum as any)[k]))
    return { jenis: 'konten', aksi: 'pasang', objek: 'utama', ringkasan: `Memasang perubahan konten${berubah.length ? ': ' + berubah.join(', ') : ' (tanpa perbedaan)'}`, sebelum, sesudah: data }
  })
}

// Mengunggah satu foto untuk dipakai di konten.
export async function unggahFoto(formData: FormData): Promise<{ url?: string; error?: string }> {
  try {
    await requireAdmin()
    const file = formData.get('file')
    if (!(file instanceof File) || !file.size) throw new Error('Pilih foto dulu.')
    const url = await simpanFoto(file)
    await catat({ jenis: 'foto', aksi: 'unggah', ringkasan: `Mengunggah foto ${file.name.slice(0, 80)}`, sesudah: { url } })
    return { url }
  } catch (error: any) {
    return { error: error.message || 'Foto gagal diunggah.' }
  }
}
