'use client'

import { useState, useRef, useMemo } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { createProduct, deleteProduct, updateProduct } from "../actions"
import { Trash2, Edit, Plus, Coffee, Image as ImageIcon, Package, Search } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

export default function ProductsClient({ products }: { products: any[] }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [editData, setEditData] = useState<any>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products
    return products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [products, searchQuery])

  async function onSubmit(formData: FormData) {
    setIsSubmitting(true)
    let res;
    if (editData) {
      res = await updateProduct(editData.id, formData)
    } else {
      res = await createProduct(formData)
    }
    
    if (res?.error) {
      toast({ variant: "destructive", title: "Gagal", description: res.error })
    } else {
      toast({ title: "Berhasil", description: "Produk berhasil disimpan" })
      setEditData(null)
      setIsFormOpen(false)
      setPreviewUrl(null)
      formRef.current?.reset()
    }
    setIsSubmitting(false)
  }

  async function handleDelete(id: string) {
    const res = await deleteProduct(id)
    if (res?.error) {
      toast({ variant: "destructive", title: "Gagal", description: res.error })
    } else {
      toast({ title: "Berhasil", description: "Produk dihapus" })
    }
  }

  const handleEdit = (p: any) => {
    setEditData(p)
    setPreviewUrl(p.image || null)
    setIsFormOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelEdit = () => {
    setEditData(null)
    setPreviewUrl(null)
    setIsFormOpen(false)
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPreviewUrl(e.target.value)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-[family-name:var(--font-poppins)] text-foreground tracking-tight">Kelola Produk</h1>
          <p className="text-sm text-muted-foreground mt-1.5 font-[family-name:var(--font-plus-jakarta)]">
            Tambahkan atau perbarui katalog biji kopi.
          </p>
        </div>
        {!isFormOpen && (
          <Button onClick={() => setIsFormOpen(true)} className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-5">
            <Plus className="w-4 h-4 mr-2" />
            Tambah Produk
          </Button>
        )}
      </div>

      {isFormOpen && (
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm transition-all">
          <div className="px-6 py-4 border-b border-border bg-muted/20">
            <h2 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">
              {editData ? 'Edit Detail Produk' : 'Produk Baru'}
            </h2>
          </div>
          <div className="p-6">
            <form action={onSubmit} ref={formRef} className="space-y-6" key={editData ? editData.id : 'new'}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Nama Produk</Label>
                  <Input name="name" defaultValue={editData?.name} className="bg-muted/30 focus-visible:ring-kopi-gold" required />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Kategori</Label>
                  <Input name="category" placeholder="Contoh: Arabica" defaultValue={editData?.category} className="bg-muted/30 focus-visible:ring-kopi-gold" required />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Harga (Rp)</Label>
                  <Input type="number" name="price" defaultValue={editData?.price} className="bg-muted/30 focus-visible:ring-kopi-gold" required />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Berat (gram)</Label>
                  <Input type="number" name="weightGram" defaultValue={editData?.weightGram} className="bg-muted/30 focus-visible:ring-kopi-gold" required />
                </div>
                <div className="space-y-2 col-span-1 md:col-span-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Tasting Notes</Label>
                  <Textarea name="tastingNotes" defaultValue={editData?.tastingNotes} className="bg-muted/30 focus-visible:ring-kopi-gold resize-none" rows={3} required />
                </div>
                
                <div className="space-y-4 col-span-1 md:col-span-2 p-5 border border-border rounded-xl bg-muted/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-muted-foreground" />
                      <Label className="text-sm font-semibold">Media Produk</Label>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1 space-y-4">
                      <div className="space-y-2">
                        <Label className="text-xs text-muted-foreground">Upload Foto (File)</Label>
                        <Input type="file" name="imageFile" accept="image/*" className="bg-background cursor-pointer file:text-foreground file:bg-muted file:border-0 file:rounded-md file:px-3 file:mr-3 hover:file:bg-muted/80" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs text-muted-foreground">Atau masukkan URL Foto</Label>
                        <Input name="image" placeholder="https://..." defaultValue={editData?.image} onChange={handleUrlChange} className="bg-background" />
                      </div>
                    </div>
                    {/* Image Preview */}
                    <div className="w-full md:w-32 h-32 rounded-lg border border-border border-dashed flex items-center justify-center bg-muted/30 overflow-hidden shrink-0">
                      {previewUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" onError={() => setPreviewUrl(null)} />
                      ) : (
                        <div className="text-center p-2">
                          <ImageIcon className="w-6 h-6 text-muted-foreground/40 mx-auto mb-1" />
                          <span className="text-[10px] text-muted-foreground">Tidak ada foto</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Label/Badge</Label>
                  <Input name="badge" placeholder="Contoh: Best Seller" defaultValue={editData?.badge} className="bg-muted/30 focus-visible:ring-kopi-gold" />
                </div>

                <div className="space-y-2 flex flex-col justify-center">
                  <div className="flex items-center gap-3 h-10 px-4 border border-border rounded-lg bg-muted/30 w-fit mt-6">
                    <Switch name="available" id="available" defaultChecked={editData ? editData.available : true} />
                    <Label htmlFor="available" className="cursor-pointer font-medium">Tersedia (In Stock)</Label>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <Button type="submit" disabled={isSubmitting} className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6">
                  {isSubmitting ? 'Menyimpan...' : (editData ? 'Simpan Perubahan' : 'Tambah Produk')}
                </Button>
                <Button type="button" variant="outline" onClick={cancelEdit} className="rounded-full px-6">
                  Batal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product List */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex flex-col">
        <div className="px-6 py-4 border-b border-border bg-muted/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Coffee className="w-4 h-4 text-muted-foreground" />
            <h2 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">Daftar Produk ({filteredProducts.length})</h2>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Cari nama atau kategori..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background h-9 rounded-full focus-visible:ring-kopi-gold border-border/60"
            />
          </div>
        </div>
        
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <Package className="w-10 h-10 text-muted-foreground/30 mb-3" />
            <p className="text-muted-foreground font-[family-name:var(--font-plus-jakarta)]">
              {searchQuery ? "Tidak ada produk yang cocok dengan pencarian Anda." : "Belum ada produk dalam katalog."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredProducts.map((p) => (
              <div key={p.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between hover:bg-muted/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl border border-border bg-muted/30 overflow-hidden shrink-0 flex items-center justify-center">
                    {p.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <Coffee className="w-6 h-6 text-muted-foreground/30" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">{p.name}</h3>
                      {p.badge && <span className="text-[10px] bg-kopi-gold text-white px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">{p.badge}</span>}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-[family-name:var(--font-plus-jakarta)]">
                      <span className="bg-muted px-2 py-0.5 rounded-md text-xs">{p.category}</span>
                      <span>•</span>
                      <span>Rp {p.price.toLocaleString('id-ID')}</span>
                      <span>•</span>
                      <span>{p.weightGram}g</span>
                    </div>
                    {!p.available && <p className="text-xs text-red-500 font-medium mt-1">Stok Habis</p>}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end mt-2 sm:mt-0">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(p)} className="rounded-lg h-9 px-3">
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
                        <AlertDialogTitle>Hapus Produk?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Tindakan ini akan menghapus produk <strong>{p.name}</strong> dari katalog secara permanen.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="rounded-full">Batal</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(p.id)} className="bg-red-500 hover:bg-red-600 text-white rounded-full">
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

