import { getProducts, getTestimonials, getPromo, getSiteSettings } from "./admin/actions";
import HomeClient from "@/components/home/HomeClient";
import MaintenanceNotice from "@/components/maintenance-notice";
import { KATALOG_BAWAAN } from "@/lib/katalog-bawaan";
import { infoToko } from "@/lib/toko";
import { kunciGroq } from "@/lib/groq";

export const revalidate = 0;

export default async function Page() {
  const [products, testimonials, promo, settings] = await Promise.all([getProducts(), getTestimonials(), getPromo(), getSiteSettings()]);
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
      />
      {databaseMati && process.env.DATABASE_URL && <MaintenanceNotice />}
    </>
  );
}
