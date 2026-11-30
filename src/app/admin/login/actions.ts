"use server";

import { createHash, timingSafeEqual } from "crypto";
import { login } from "@/lib/auth";
import { redirect } from "next/navigation";

const ringkas = (v: string) => createHash("sha256").update(v).digest();

export async function handleLogin(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASS;
  if (!expected || (process.env.JWT_SECRET || "").length < 16) {
    return { error: "Login admin belum diaktifkan. Isi ADMIN_PASS dan JWT_SECRET (minimal 16 karakter) di Vercel, lalu Redeploy." };
  }
  if (!timingSafeEqual(ringkas(password), ringkas(expected))) {
    // Memperlambat percobaan menebak kata sandi.
    await new Promise((r) => setTimeout(r, 1500));
    return { error: "Kata sandi salah." };
  }
  await login();
  redirect("/admin");
}
