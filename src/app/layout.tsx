import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const editorial = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
  weight: ["400", "500", "600"]
});

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
  width: "device-width",
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Luzea | Cabeleireiro Premium em Almada",
    template: "%s | Luzea"
  },
  description: "Landing page premium para cabeleireiro moderno em Almada. Cortes, coloração, madeixas, brushing, penteados e tratamentos capilares.",
  keywords: ["cabeleireiro em Almada", "salão de cabeleireiro Almada", "coloração Almada", "madeixas Almada", "brushing Almada"],
  openGraph: {
    title: "Luzea | Cabeleireiro Premium em Almada",
    description: site.description,
    url: site.url,
    siteName: "Luzea",
    locale: "pt_PT",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1523263685509-57c1d050d19b?auto=format&fit=crop&w=1200&q=84",
        width: 1200,
        height: 630,
        alt: "Cabelo luminoso num salão premium"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Luzea | Cabeleireiro Premium em Almada",
    description: site.description
  },
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large"
    }
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className={`${inter.variable} ${editorial.variable}`}>
      <body>{children}</body>
    </html>
  );
}
