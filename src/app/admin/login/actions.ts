"use server";

import { login } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function handleLogin(formData: FormData) {
  const password = formData.get("password") as string;
  const expectedPassword = process.env.ADMIN_PASS || "kopikenteng123";

  if (password === expectedPassword) {
    await login(password);
    redirect("/admin");
  } else {
    return { error: "Password salah!" };
  }
}
