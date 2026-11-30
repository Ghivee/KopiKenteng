import { getProducts, getTestimonials, getPromo } from "./admin/actions";
import { getSiteSettings } from "./admin/actions";
import HomeClient from "@/components/home/HomeClient";
import MaintenanceNotice from "@/components/maintenance-notice";
import { KATALOG_BAWAAN } from "@/lib/katalog-bawaan";

export const revalidate = 0; // Dynamic for now, or could use ISG

export default async function Page() {
  const [productsResult, testimonialsResult, promoResult, settingsResult] = await Promise.allSettled([
    getProducts(),
    getTestimonials(),
    getPromo(),
    getSiteSettings()
  ]);

  const dariDatabase = productsResult.status === 'fulfilled' ? productsResult.value : [];
  const testimonials = testimonialsResult.status === 'fulfilled' ? testimonialsResult.value : [];
  const promo = promoResult.status === 'fulfilled' ? promoResult.value : null;
  const settings = settingsResult.status === 'fulfilled' ? settingsResult.value : null;

  // getSiteSettings mengembalikan null hanya bila basis data tidak menjawab (mis. proyek dijeda).
  const databaseDown = settings === null;
  const products = databaseDown ? KATALOG_BAWAAN : dariDatabase;

  return (
    <>
      <HomeClient 
        initialProducts={products} 
        initialTestimonials={testimonials} 
        initialPromo={promo} 
        settings={settings} 
      />
      {databaseDown && process.env.DATABASE_URL && <MaintenanceNotice />}
    </>
  );
}
