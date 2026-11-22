'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { upsertPromo } from "../actions"
import { useToast } from "@/hooks/use-toast"
import { Tag, Sparkles } from "lucide-react"

export default function PromoClient({ promo }: { promo: any }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  async function onSubmit(formData: FormData) {
    setIsSubmitting(true)
    const res = await upsertPromo(formData)
    
    if (res?.error) {
      toast({ variant: "destructive", title: "Gagal", description: res.error })
    } else {
      toast({ title: "Berhasil", description: "Pengaturan promo disimpan" })
    }
    
    setIsSubmitting(false)
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-poppins)] text-foreground tracking-tight">Promo & Penawaran</h1>
        <p className="text-sm text-muted-foreground mt-1.5 font-[family-name:var(--font-plus-jakarta)]">
          Atur banner promosi yang akan ditampilkan di halaman depan website.
        </p>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-border bg-muted/20 flex items-center gap-2">
          <Tag className="w-4 h-4 text-muted-foreground" />
          <h2 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">Pengaturan Banner Promo</h2>
        </div>
        
        <div className="p-6">
          <form action={onSubmit} className="space-y-8">
            
            {/* Status Toggle */}
            <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-muted/10">
              <div className="mt-1">
                <Switch name="active" id="active" defaultChecked={promo?.active} />
              </div>
              <div>
                <Label htmlFor="active" className="text-base font-semibold cursor-pointer">Aktifkan Banner Promo</Label>
                <p className="text-sm text-muted-foreground font-[family-name:var(--font-plus-jakarta)] mt-1">
                  Saat diaktifkan, banner penawaran spesial akan muncul di halaman beranda.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Judul Promo</Label>
                <div className="relative">
                  <Input name="title" defaultValue={promo?.title} className="bg-muted/30 focus-visible:ring-kopi-gold pl-10" required />
                  <Sparkles className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Deskripsi Singkat</Label>
                <Textarea name="description" defaultValue={promo?.description} className="bg-muted/30 focus-visible:ring-kopi-gold resize-none" rows={3} required />
                <p className="text-[11px] text-muted-foreground">Berikan detail promosi, contoh: "Diskon 20% untuk semua varian Arabica."</p>
              </div>

              <div className="space-y-2 max-w-sm">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Berlaku Hingga (Opsional)</Label>
                <Input name="validUntil" placeholder="Contoh: 31 Desember 2026" defaultValue={promo?.validUntil} className="bg-muted/30 focus-visible:ring-kopi-gold" />
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <Button type="submit" disabled={isSubmitting} className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 h-10">
                {isSubmitting ? 'Menyimpan...' : 'Simpan Pengaturan'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
