'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'
import { getSession } from '@/lib/auth'

// Server action bisa dipanggil dari alamat mana pun, jadi tiap perubahan memeriksa sesi sendiri.
async function requireAdmin() {
  const session = await getSession()
  if (!session?.admin) throw new Error('Sesi admin tidak sah. Silakan masuk kembali.')
}

// Validations
const ProductSchema = z.object({
  name: z.string().min(1, "Nama produk wajib diisi"),
  category: z.string().min(1, "Kategori wajib diisi"),
  tastingNotes: z.string(),
  price: z.coerce.number().min(0, "Harga tidak valid"),
  weightGram: z.coerce.number().min(0, "Berat tidak valid"),
  badge: z.string().optional().nullable(),
  available: z.boolean(),
  image: z.string().optional(),
})

const TestimonialSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  area: z.string().min(1, "Area wajib diisi"),
  quote: z.string().min(1, "Testimoni wajib diisi"),
  rating: z.coerce.number().min(1).max(5).optional().nullable(),
})

const PromoSchema = z.object({
  active: z.boolean(),
  title: z.string(),
  description: z.string(),
  validUntil: z.string().optional().nullable(),
})

// Klien Storage dibuat saat dipakai: tanpa variabel Supabase, halaman publik tetap bisa dibangun dan dibuka.
function storageClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  // Use service role key if available for bypassing RLS, otherwise anon key
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) throw new Error("Penyimpanan gambar belum diatur (variabel Supabase kosong).")
  return createClient(url, key)
}

async function saveFileToSupabase(file: File | null): Promise<string | null> {
  if (!file || file.size === 0) return null;
  
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  
  // Create a unique filename
  const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
  
  const supabase = storageClient()
  const { data, error } = await supabase
    .storage
    .from('images')
    .upload(`products/${filename}`, buffer, {
      contentType: file.type,
      upsert: false
    })

  if (error) {
    console.error("Supabase Storage error:", error);
    throw new Error("Gagal mengunggah gambar ke Supabase");
  }

  // Get public URL
  const { data: publicUrlData } = supabase
    .storage
    .from('images')
    .getPublicUrl(`products/${filename}`)

  return publicUrlData.publicUrl;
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
  try { await requireAdmin() } catch (error: any) { return { error: error.message as string } }
  try {
    const rawData = {
      name: formData.get('name'),
      category: formData.get('category'),
      tastingNotes: formData.get('tastingNotes'),
      price: formData.get('price'),
      weightGram: formData.get('weightGram'),
      badge: formData.get('badge') || null,
      available: formData.get('available') === 'on',
    }

    const parsed = ProductSchema.parse(rawData)
    const file = formData.get('imageFile') as File | null;
    
    let imagePath = formData.get('image') as string || '';
    if (file && file.size > 0) {
      const savedPath = await saveFileToSupabase(file);
      if (savedPath) imagePath = savedPath;
    }

    await prisma.product.create({ 
      data: { ...parsed, image: imagePath }
    })
    
    revalidatePath('/admin/products')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    console.error(error)
    return { error: error.message || "Terjadi kesalahan" }
  }
}

export async function updateProduct(id: string, formData: FormData) {
  try { await requireAdmin() } catch (error: any) { return { error: error.message as string } }
  try {
    const rawData = {
      name: formData.get('name'),
      category: formData.get('category'),
      tastingNotes: formData.get('tastingNotes'),
      price: formData.get('price'),
      weightGram: formData.get('weightGram'),
      badge: formData.get('badge') || null,
      available: formData.get('available') === 'on',
    }

    const parsed = ProductSchema.parse(rawData)
    const file = formData.get('imageFile') as File | null;
    let imagePath = formData.get('image') as string;
    
    if (file && file.size > 0) {
      const savedPath = await saveFileToSupabase(file);
      if (savedPath) imagePath = savedPath;
    }

    await prisma.product.update({ 
      where: { id }, 
      data: { ...parsed, image: imagePath || '' } 
    })
    
    revalidatePath('/admin/products')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    console.error(error)
    return { error: error.message || "Terjadi kesalahan" }
  }
}

export async function deleteProduct(id: string) {
  try { await requireAdmin() } catch (error: any) { return { error: error.message as string } }
  try {
    await prisma.product.delete({ where: { id } })
    revalidatePath('/admin/products')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: "Gagal menghapus produk" }
  }
}

// -- Testimonials --
export async function getTestimonials() {
  try {
    return await prisma.testimonial.findMany({ orderBy: { createdAt: 'desc' } })
  } catch (error) {
    console.error('[getTestimonials] DB error:', error)
    return []
  }
}

export async function createTestimonial(formData: FormData) {
  try { await requireAdmin() } catch (error: any) { return { error: error.message as string } }
  try {
    const rawData = {
      name: formData.get('name'),
      area: formData.get('area'),
      quote: formData.get('quote'),
      rating: formData.get('rating') ? Number(formData.get('rating')) : null,
    }
    const parsed = TestimonialSchema.parse(rawData)
    await prisma.testimonial.create({ data: parsed })
    revalidatePath('/admin/testimonials')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: error.message || "Terjadi kesalahan" }
  }
}

export async function updateTestimonial(id: string, formData: FormData) {
  try { await requireAdmin() } catch (error: any) { return { error: error.message as string } }
  try {
    const rawData = {
      name: formData.get('name'),
      area: formData.get('area'),
      quote: formData.get('quote'),
      rating: formData.get('rating') ? Number(formData.get('rating')) : null,
    }
    const parsed = TestimonialSchema.parse(rawData)
    await prisma.testimonial.update({ where: { id }, data: parsed })
    revalidatePath('/admin/testimonials')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: error.message || "Terjadi kesalahan" }
  }
}

export async function deleteTestimonial(id: string) {
  try { await requireAdmin() } catch (error: any) { return { error: error.message as string } }
  try {
    await prisma.testimonial.delete({ where: { id } })
    revalidatePath('/admin/testimonials')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: "Gagal menghapus testimoni" }
  }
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
  try { await requireAdmin() } catch (error: any) { return { error: error.message as string } }
  try {
    const rawData = {
      active: formData.get('active') === 'on',
      title: formData.get('title'),
      description: formData.get('description'),
      validUntil: formData.get('validUntil') || null,
    }
    const parsed = PromoSchema.parse(rawData)
    
    const existing = await prisma.promo.findFirst()
    if (existing) {
      await prisma.promo.update({ where: { id: existing.id }, data: parsed })
    } else {
      await prisma.promo.create({ data: parsed })
    }
    
    revalidatePath('/admin/promo')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: error.message || "Terjadi kesalahan" }
  }
}

// -- Site Settings --
export async function getSiteSettings() {
  try {
    let settings = await prisma.siteSettings.findUnique({ where: { id: 'global' } });
    if (!settings) {
      settings = await prisma.siteSettings.create({ data: { id: 'global' } });
    }
    return settings;
  } catch (error) {
    console.error('[getSiteSettings] DB error:', error)
    return null
  }
}

export async function updateSiteSettings(formData: FormData) {
  try { await requireAdmin() } catch (error: any) { return { error: error.message as string } }
  try {
    const rawData = {
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      address: formData.get('address') as string,
      hours: formData.get('hours') as string,
      instagram: formData.get('instagram') as string,
      storyQuote: formData.get('storyQuote') as string,
    }
    
    await prisma.siteSettings.update({
      where: { id: 'global' },
      data: rawData
    })
    
    revalidatePath('/admin/settings')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    console.error(error)
    return { error: "Gagal menyimpan pengaturan" }
  }
}
