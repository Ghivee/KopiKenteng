"use client";

import { useState } from "react";
import { handleLogin } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const res = await handleLogin(formData);
    
    if (res?.error) {
      toast({
        variant: "destructive",
        title: "Login Gagal",
        description: res.error,
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-background px-4 sm:px-6">
      
      <div className="w-full max-w-sm mb-8 text-center space-y-4">
        <Link href="/" className="inline-block">
          <img src="/images/logo.png" alt="Logo" className="w-14 h-14 rounded-full mx-auto shadow-sm" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-[family-name:var(--font-poppins)] text-foreground">Masuk Admin</h1>
          <p className="text-sm text-muted-foreground mt-1 font-[family-name:var(--font-plus-jakarta)]">
            Akses dashboard kontrol Kopi Kenteng.
          </p>
        </div>
      </div>

      <div className="w-full max-w-sm bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 bg-muted/20 border-b border-border flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Kawasan Terbatas</span>
        </div>
        
        <form onSubmit={onSubmit} className="p-6 space-y-6">
          <div className="space-y-3">
            <div className="relative">
              <Input 
                type="password" 
                name="password" 
                placeholder="Kata sandi..." 
                required 
                autoComplete="current-password"
                className="w-full pl-10 bg-muted/30 h-12 rounded-xl focus-visible:ring-kopi-gold transition-shadow text-base"
              />
              <Lock className="w-5 h-5 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 rounded-xl font-semibold flex items-center justify-center gap-2" 
            disabled={loading}
          >
            {loading ? "Memverifikasi..." : (
              <>
                Lanjutkan <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-muted-foreground font-[family-name:var(--font-plus-jakarta)] flex items-center justify-center gap-1">
          <Lock className="w-3 h-3" /> Dilindungi Enkripsi Cuid
        </p>
      </div>
    </div>
  );
}
