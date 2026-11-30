import type { Metadata } from "next";
import { Poppins, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const JUDUL = "Kopi Kenteng | Kopi dari Banjarnegara";
const RINGKAS = "Arabica, Robusta, dan green bean dari Banjarnegara. Lihat harga dan pesan lewat WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL("https://kopikenteng.vercel.app"),
  title: JUDUL,
  description: RINGKAS,
  icons: { icon: "/images/logo-mark.jpg" },
  openGraph: { title: JUDUL, description: RINGKAS, url: "/", siteName: "Kopi Kenteng", type: "website", locale: "id_ID", images: [{ url: "/images/hero-bg.jpg", width: 1344, height: 768, alt: "Biji kopi di atas karung goni" }] },
  twitter: { card: "summary_large_image", title: JUDUL, description: RINGKAS, images: ["/images/hero-bg.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${plusJakarta.variable} antialiased bg-background text-foreground`}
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
