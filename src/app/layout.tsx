import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { BackToTop } from "@/components/BackToTop";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Tree Jewels | Nature-Crafted Jewelry & Heirloom Gifts",
    template: "%s | Tree Jewels",
  },
  description: site.description,
  icons: { apple: site.logos.mark },
  openGraph: {
    type: "website",
    siteName: "Tree Jewels",
    title: "Tree Jewels | Nature-Crafted Jewelry & Heirloom Gifts",
    description: site.description,
    images: [{ url: site.logos.full, width: 1536, height: 1024, alt: "Tree Jewels logo" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#3B6E24",
};

const siteLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": site.url + "/#organization",
    name: site.name,
    url: site.url,
    logo: site.url + site.logos.mark,
    description: site.description,
    parentOrganization: { "@type": "Organization", name: site.group.name, url: site.group.url },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": site.url + "/#website",
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": site.url + "/#organization" },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen">
        <JsonLd data={siteLd} />
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
