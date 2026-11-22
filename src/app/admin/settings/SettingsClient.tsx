"use client";

import { useState } from "react";
import { updateSiteSettings } from "../actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Settings as SettingsIcon, Phone, Mail, Instagram, Clock, MapPin, Quote } from "lucide-react";

export default function SettingsClient({ settings }: { settings: any }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  async function onSubmit(formData: FormData) {
    setIsSubmitting(true);
    const res = await updateSiteSettings(formData);
    
    if (res?.error) {
      toast({ variant: "destructive", title: "Gagal", description: res.error });
    } else {
      toast({ title: "Berhasil", description: "Pengaturan berhasil disimpan" });
    }
    
    setIsSubmitting(false);
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold font-[family-name:var(--font-poppins)] text-foreground tracking-tight">Pengaturan Website</h1>
        <p className="text-sm text-muted-foreground mt-1.5 font-[family-name:var(--font-plus-jakarta)]">
          Kelola informasi kontak, footer, dan detail profil Kopi Kenteng.
        </p>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-border bg-muted/20 flex items-center gap-2">
          <SettingsIcon className="w-4 h-4 text-muted-foreground" />
          <h2 className="font-semibold text-foreground font-[family-name:var(--font-poppins)]">Informasi Profil & Kontak</h2>
        </div>
        
        <div className="p-6">
          <form action={onSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Nomor WhatsApp</Label>
                <div className="relative">
                  <Input name="phone" defaultValue={settings?.phone} className="bg-muted/30 focus-visible:ring-kopi-gold pl-10" required />
                  <Phone className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Email Utama</Label>
                <div className="relative">
                  <Input type="email" name="email" defaultValue={settings?.email} className="bg-muted/30 focus-visible:ring-kopi-gold pl-10" required />
                  <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Username Instagram</Label>
                <div className="relative">
                  <Input name="instagram" defaultValue={settings?.instagram} className="bg-muted/30 focus-visible:ring-kopi-gold pl-10" required />
                  <Instagram className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Jam Operasional</Label>
                <div className="relative">
                  <Input name="hours" defaultValue={settings?.hours} className="bg-muted/30 focus-visible:ring-kopi-gold pl-10" required />
                  <Clock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Alamat Lengkap</Label>
                <div className="relative">
                  <Textarea name="address" defaultValue={settings?.address} className="bg-muted/30 focus-visible:ring-kopi-gold pl-10 resize-none" rows={3} required />
                  <MapPin className="w-4 h-4 text-muted-foreground absolute left-3.5 top-4" />
                </div>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Brand Story (Kutipan Singkat)</Label>
                <div className="relative">
                  <Textarea name="storyQuote" defaultValue={settings?.storyQuote} className="bg-muted/30 focus-visible:ring-kopi-gold pl-10 resize-none" rows={2} required />
                  <Quote className="w-4 h-4 text-muted-foreground absolute left-3.5 top-4" />
                </div>
                <p className="text-[11px] text-muted-foreground pl-10">Kutipan ini akan ditampilkan dengan gaya miring (italic) di halaman Tentang Kami.</p>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <Button type="submit" disabled={isSubmitting} className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 h-10">
                {isSubmitting ? "Menyimpan..." : "Simpan Pengaturan"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
