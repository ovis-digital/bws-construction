import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { siteConfig } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bws-construction.vercel.app"),
  title: {
    default: `${siteConfig.legalName} | Professional Roofing & Construction in ${siteConfig.fullLocation}`,
    template: `%s | ${siteConfig.legalName}`,
  },
  description: siteConfig.description,
  keywords: [
    "roofing contractor",
    "construction company",
    "North Idaho",
    "architectural shingles",
    "metal roofing",
    "roof repair",
    "kitchen remodeling",
    "bathroom remodeling",
    "decks",
    "shops",
    "BW's Construction",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.legalName,
    title: `${siteConfig.legalName} | Professional Roofing & Construction in ${siteConfig.fullLocation}`,
    description: siteConfig.description,
    images: [
      {
        url: "/assets/images/hero/hero-home.jpg",
        width: 1792,
        height: 1024,
        alt: `${siteConfig.legalName} - Professional Roofing & Construction`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.legalName} | Professional Roofing & Construction in ${siteConfig.fullLocation}`,
    description: siteConfig.description,
    images: ["/assets/images/hero/hero-home.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollToTop />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
