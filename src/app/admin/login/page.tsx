"use client";

import { useState } from "react";
import Link from "next/link";
import { handleLogin } from "./actions";

export default function LoginPage() {
  const [memuat, setMemuat] = useState(false);
  const [galat, setGalat] = useState("");
  const [lihat, setLihat] = useState(false);

  const kirim = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMemuat(true);
    setGalat("");
    const data = new FormData(e.currentTarget);
    // Bila berhasil, server mengalihkan ke /admin.
    const hasil = await handleLogin(data);
    if (hasil?.error) setGalat(hasil.error);
    setMemuat(false);
  };

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-background px-5 py-10">
      <div className="w-full max-w-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-mark.jpg" alt="" width={56} height={56} className="h-14 w-14 rounded-full" />
        <h1 className="mt-5 font-[family-name:var(--font-poppins)] text-2xl font-semibold">Masuk admin Kopi Kenteng</h1>
        <form onSubmit={kirim} className="mt-6">
          <label htmlFor="password" className="text-sm font-medium">Kata sandi</label>
          <input id="password" name="password" type={lihat ? "text" : "password"} required autoComplete="current-password" aria-describedby={galat ? "galat" : undefined} className="mt-2 min-h-12 w-full rounded-lg border border-border bg-card px-3 text-base" />
          <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-2 text-sm text-muted-foreground">
            <input type="checkbox" checked={lihat} onChange={(e) => setLihat(e.target.checked)} className="h-4 w-4" />
            Tampilkan kata sandi
          </label>
          {galat && <p id="galat" role="alert" className="mt-2 text-sm text-destructive">{galat}</p>}
          <button type="submit" disabled={memuat} className="mt-4 min-h-12 w-full rounded-lg bg-primary font-semibold text-primary-foreground disabled:opacity-60">{memuat ? "Memeriksa…" : "Masuk"}</button>
        </form>
        <Link href="/" className="mt-4 inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4">Kembali ke situs</Link>
      </div>
    </main>
  );
}
