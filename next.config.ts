import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Foto produk dikirim lewat server action; batas bawaan 1 MB terlalu kecil. Vercel membatasi sekitar 4,5 MB.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  // Alamat halaman situs lama tetap jalan.
  async redirects() {
    return [
      ["/index.html", "/"], ["/product.html", "/#katalog"], ["/faq.html", "/#cara-pesan"], ["/faq", "/#cara-pesan"], ["/blog", "/"],
      ["/privacy-policy.html", "/privacy-policy"], ["/syarat-ketentuan.html", "/syarat-ketentuan"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
