"use server";

import { login } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function handleLogin(formData: FormData) {
  const password = formData.get("password") as string;
  const expectedPassword = process.env.ADMIN_PASS;
  if (!expectedPassword || (process.env.JWT_SECRET || "").length < 16) {
    return { error: "Login admin belum diaktifkan. Atur ADMIN_PASS dan JWT_SECRET di server." };
  }

  if (password === expectedPassword) {
    await login(password);
    redirect("/admin");
  } else {
    return { error: "Password salah!" };
  }
}
