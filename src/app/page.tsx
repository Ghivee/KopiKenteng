import { getProducts, getTestimonials, getPromo, getSiteSettings } from "./admin/actions";
import HomeClient from "@/components/home/HomeClient";
import MaintenanceNotice from "@/components/maintenance-notice";
import { KATALOG_BAWAAN } from "@/lib/katalog-bawaan";
import { infoToko } from "@/lib/toko";
import { kunciGroq } from "@/lib/groq";
import { bacaKonten } from "@/lib/konten-server";
import type { Metadata } from "next";

// Halaman disimpan sebentar di server supaya cepat; simpanan dibersihkan saat admin mengubah isi.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await bacaKonten();
  return { title: meta.judul, description: meta.deskripsi, openGraph: { title: meta.judul, description: meta.deskripsi, url: "/", siteName: "Kopi Kenteng", type: "website", locale: "id_ID", images: ["/images/produk/robusta-depan.jpg"] } };
}

export default async function Page() {
  const [products, testimonials, promo, settings, konten] = await Promise.all([getProducts(), getTestimonials(), getPromo(), getSiteSettings(), bacaKonten()]);
  // getSiteSettings mengembalikan null hanya bila basis data tidak menjawab (mis. belum diatur atau dijeda).
  const databaseMati = settings === null;

  return (
    <>
      <HomeClient
        products={databaseMati ? KATALOG_BAWAAN : products}
        testimonials={testimonials}
        promo={promo}
        toko={infoToko(settings)}
        chatAktif={!!kunciGroq()}
        konten={konten}
      />
      {databaseMati && process.env.DATABASE_URL && <MaintenanceNotice />}
    </>
  );
}
