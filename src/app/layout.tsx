import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const JUDUL = "Kopi Kenteng | Kopi dari Banjarnegara";
const RINGKAS = "Kopi Arabica, Robusta, dan Natural dari Banjarnegara. Lihat harga dan pesan lewat WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kopikenteng.vercel.app"),
  title: JUDUL,
  description: RINGKAS,
  icons: { icon: "/images/logo-mark.jpg" },
  openGraph: { title: JUDUL, description: RINGKAS, url: "/", siteName: "Kopi Kenteng", type: "website", locale: "id_ID", images: [{ url: "/images/produk/robusta-depan.jpg", width: 800, height: 1000, alt: "Kemasan Kopi Kenteng Robusta Banjarnegara" }] },
  twitter: { card: "summary_large_image", title: JUDUL, description: RINGKAS, images: ["/images/produk/robusta-depan.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${poppins.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="kopi-kenteng-theme"
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
