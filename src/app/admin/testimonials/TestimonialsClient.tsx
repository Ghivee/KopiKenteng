'use client'

import { useState, useRef, useMemo } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createTestimonial, deleteTestimonial, updateTestimonial } from "../actions"
import { Trash2, Edit, Plus, MessageSquare, Star, Search } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

export default function TestimonialsClient({ testimonials }: { testimonials: any[] }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editData, setEditData] = useState<any>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)

  const filteredTestimonials = useMemo(() => {
    if (!searchQuery) return testimonials
    return testimonials.filter(t => 
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      t.area.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [testimonials, searchQuery])

  async function onSubmit(formData: FormData) {
    setIsSubmitting(true)
    let res;
    if (editData) {
      res = await updateTestimonial(editData.id, formData)
    } else {
      res = await createTestimonial(formData)
    }
    
    if (res?.error) {
      toast({ variant: "destructive", title: "Gagal", description: res.error })
    } else {
      toast({ title: "Berhasil", description: "Testimoni berhasil disimpan" })
      setEditData(null)
      setIsFormOpen(false)
      formRef.current?.reset()
    }
    setIsSubmitting(false)
  }

  async function handleDelete(id: string) {
    const res = await deleteTestimonial(id)
    if (res?.error) {
      toast({ variant: "destructive", title: "Gagal", description: res.error })
    } else {
      toast({ title: "Berhasil", description: "Testimoni dihapus" })
    }
  }

  const handleEdit = (t: any) => {
    setEditData(t)
    setIsFormOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelEdit = () => {
    setEditData(null)
    setIsFormOpen(false)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-[family-name:var(--font-poppins)] text-foreground tracking-tight">Kelola Testimoni</h1>
          <p className="text-sm text-muted-foreground mt-1.5 font-[family-name:var(--font-plus-jakarta)]">
            Tampilkan ulasan pelanggan terbaik di halaman beranda.
          </p>
        </div>
        {!isFormOpen && (
          <Button onClick={() => setIsFormOpen(true)} className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-5">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Testimoni
          </Button>
        )}
      </div>

      {isFormOpen && (
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm transition-all">
          <div className="px-6 py-4 border-b border-border bg-muted/20">
            <h2 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">
              {editData ? 'Edit Testimoni' : 'Testimoni Baru'}
            </h2>
          </div>
          <div className="p-6">
            <form action={onSubmit} ref={formRef} className="space-y-6" key={editData ? editData.id : 'new'}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Nama Pelanggan</Label>
                  <Input name="name" defaultValue={editData?.name} className="bg-muted/30 focus-visible:ring-kopi-gold" required />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Area / Kota</Label>
                  <Input name="area" placeholder="Contoh: Jakarta Selatan" defaultValue={editData?.area} className="bg-muted/30 focus-visible:ring-kopi-gold" required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Rating Bintang (1-5)</Label>
                  <Input type="number" min="1" max="5" name="rating" defaultValue={editData?.rating || 5} className="bg-muted/30 focus-visible:ring-kopi-gold max-w-[200px]" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Isi Testimoni</Label>
                  <Textarea name="quote" defaultValue={editData?.quote} className="bg-muted/30 focus-visible:ring-kopi-gold resize-none" rows={4} required />
                </div>
              </div>
              
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <Button type="submit" disabled={isSubmitting} className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6">
                  {isSubmitting ? 'Menyimpan...' : (editData ? 'Simpan Perubahan' : 'Tambah Testimoni')}
                </Button>
                <Button type="button" variant="outline" onClick={cancelEdit} className="rounded-full px-6">
                  Batal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Testimonials List */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <div className="px-6 py-4 border-b border-border bg-muted/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-muted-foreground" />
            <h2 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">Daftar Testimoni ({filteredTestimonials.length})</h2>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Cari nama atau area..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background h-9 rounded-full focus-visible:ring-kopi-gold border-border/60"
            />
          </div>
        </div>
        
        {filteredTestimonials.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <MessageSquare className="w-10 h-10 text-muted-foreground/30 mb-3" />
            <p className="text-muted-foreground font-[family-name:var(--font-plus-jakarta)]">
              {searchQuery ? "Tidak ada testimoni yang cocok dengan pencarian Anda." : "Belum ada testimoni."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredTestimonials.map((t) => (
              <div key={t.id} className="p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between hover:bg-muted/10 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="font-semibold text-foreground font-[family-name:var(--font-poppins)] truncate">{t.name}</h3>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-md font-[family-name:var(--font-plus-jakarta)]">{t.area}</span>
                  </div>
                  {t.rating && (
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-kopi-gold text-kopi-gold" />
                      ))}
                    </div>
                  )}
                  <p className="text-sm text-foreground/80 font-[family-name:var(--font-plus-jakarta)] leading-relaxed line-clamp-2">
                    "{t.quote}"
                  </p>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end mt-4 sm:mt-0">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(t)} className="rounded-lg h-9 px-3">
                    <Edit className="h-3.5 w-3.5 mr-2" /> Edit
                  </Button>
                  
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm" className="rounded-lg h-9 px-3 text-red-500 hover:text-red-600 hover:bg-red-50 border-border">
                        <Trash2 className="h-3.5 w-3.5 mr-2" /> Hapus
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="rounded-2xl">
                      <AlertDialogHeader>
                        <AlertDialogTitle>Hapus Testimoni?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Tindakan ini akan menghapus testimoni dari <strong>{t.name}</strong> secara permanen.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="rounded-full">Batal</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(t.id)} className="bg-red-500 hover:bg-red-600 text-white rounded-full">
                          Hapus Permanen
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
