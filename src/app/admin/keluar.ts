"use server";

import { redirect } from "next/navigation";
import { getSession, logout } from "@/lib/auth";
import { catat } from "@/lib/riwayat";

export async function keluar() {
  if (await getSession()) await catat({ jenis: "masuk", aksi: "keluar", ringkasan: "Keluar dari admin" });
  await logout();
  redirect("/admin/login");
}
