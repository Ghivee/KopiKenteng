import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Alamat halaman situs lama tetap jalan.
  async redirects() {
    return [
      ["/index.html", "/"], ["/product.html", "/#katalog"], ["/faq.html", "/faq"],
      ["/privacy-policy.html", "/privacy-policy"], ["/syarat-ketentuan.html", "/syarat-ketentuan"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
