import { getProducts, getTestimonials, getPromo } from "./admin/actions";
import { getSiteSettings } from "./admin/actions";
import HomeClient from "@/components/home/HomeClient";

export const revalidate = 0; // Dynamic for now, or could use ISG

export default async function Page() {
  const [productsResult, testimonialsResult, promoResult, settingsResult] = await Promise.allSettled([
    getProducts(),
    getTestimonials(),
    getPromo(),
    getSiteSettings()
  ]);

  const products = productsResult.status === 'fulfilled' ? productsResult.value : [];
  const testimonials = testimonialsResult.status === 'fulfilled' ? testimonialsResult.value : [];
  const promo = promoResult.status === 'fulfilled' ? promoResult.value : null;
  const settings = settingsResult.status === 'fulfilled' ? settingsResult.value : null;

  return (
    <HomeClient 
      initialProducts={products} 
      initialTestimonials={testimonials} 
      initialPromo={promo} 
      settings={settings} 
    />
  );
}
