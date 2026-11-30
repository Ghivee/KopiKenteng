import { Metadata } from "next";
import { getSiteSettings } from "../admin/actions";
import HalamanTeks from "@/components/halaman-teks";
import { infoToko } from "@/lib/toko";
import { bacaKonten } from "@/lib/konten-server";

export const revalidate = 0;
export const metadata: Metadata = { title: "Pertanyaan umum | Kopi Kenteng", description: "Pertanyaan yang sering diajukan tentang Kopi Kenteng." };

export default async function FAQPage() {
  const [settings, { faq }] = await Promise.all([getSiteSettings(), bacaKonten()]);
  return <HalamanTeks judul={faq.judul} toko={infoToko(settings)} bagian={faq.butir.filter((f) => f.tanya).map((f) => ({ judul: f.tanya, isi: <p>{f.jawab}</p> }))} />;
}
