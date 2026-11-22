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

export const metadata: Metadata = {
  title: "Kopi Kenteng — Kemurnian Biji Kopi Pilihan, Langsung di Genggaman Anda",
  description:
    "Menghadirkan pengalaman ngopi otentik dengan biji kopi terbaik Nusantara. Biji kopi premium Arabica & Robusta asal Banjarnegara, dipanggang dengan dedikasi tinggi.",
  keywords: [
    "Kopi Kenteng",
    "kopi Banjarnegara",
    "biji kopi premium",
    "Arabica",
    "Robusta",
    "kopi Nusantara",
    "kopi artisanal",
  ],
  authors: [{ name: "Kopi Kenteng" }],
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    title: "Kopi Kenteng — Kemurnian Biji Kopi Pilihan",
    description:
      "Menghadirkan pengalaman ngopi otentik dengan biji kopi terbaik Nusantara. Dipanggang dengan dedikasi tinggi untuk secangkir kesempurnaan.",
    url: "https://kopikenteng.vercel.app/",
    siteName: "Kopi Kenteng",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1344,
        height: 768,
        alt: "Kopi Kenteng - Biji Kopi Premium Banjarnegara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kopi Kenteng — Kemurnian Biji Kopi Pilihan",
    description:
      "Menghadirkan pengalaman ngopi otentik dengan biji kopi terbaik Nusantara.",
    images: ["/images/hero-bg.jpg"],
  },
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
