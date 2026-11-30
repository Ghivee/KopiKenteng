"use server";

import { createHash, timingSafeEqual } from "crypto";
import { login } from "@/lib/auth";
import { redirect } from "next/navigation";
import { catat, terlaluSeringGagal } from "@/lib/riwayat";

const ringkas = (v: string) => createHash("sha256").update(v).digest();

export async function handleLogin(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASS;
  if (!expected || (process.env.JWT_SECRET || "").length < 16) {
    return { error: "Login admin belum diaktifkan. Isi ADMIN_PASS dan JWT_SECRET (minimal 16 karakter) di Vercel, lalu Redeploy." };
  }
  if (await terlaluSeringGagal()) return { error: "Terlalu banyak percobaan. Tunggu 15 menit." };
  if (!timingSafeEqual(ringkas(password), ringkas(expected))) {
    await catat({ jenis: "masuk", aksi: "gagal", ringkasan: "Percobaan masuk dengan kata sandi salah" });
    // Memperlambat percobaan menebak kata sandi.
    await new Promise((r) => setTimeout(r, 1500));
    return { error: "Kata sandi salah." };
  }
  await login();
  await catat({ jenis: "masuk", aksi: "berhasil", ringkasan: "Masuk ke admin" });
  redirect("/admin");
}
