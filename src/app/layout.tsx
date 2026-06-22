import type { Metadata } from "next";
import { Inter, Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Veloura Salon & Beauty Studio | Luxury Beauty in Dallas",
  description: "Experience personalized beauty services delivered by expert stylists in a luxury salon environment in Dallas, Texas. Specializing in luxury hair transformations, bridal beauty, and advanced color treatments.",
  keywords: ["luxury salon dallas", "hair transformations", "bridal beauty", "hair color", "balayage", "veloura salon"],
  openGraph: {
    title: "Veloura Salon & Beauty Studio | Luxury Beauty. Timeless Confidence.",
    description: "Experience personalized beauty services delivered by expert stylists in a luxury salon environment in Dallas, Texas.",
    url: "https://velourasalon.com",
    siteName: "Veloura Salon & Beauty Studio",
    images: [
      {
        url: "https://velourasalon.com/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} ${outfit.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
