import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { STORE } from "@/lib/config";
import { organizationJsonLd } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arboorganic.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${STORE.name}: 100% Organic Cotton T-Shirts & Hoodies`, template: `%s · ${STORE.name}` },
  description: `${STORE.mission} 100% organic cotton tees and hoodies, no polyester. Free US shipping over $50 and free size exchanges.`,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: STORE.name, url: siteUrl, images: [{ url: "/arbo-organic-logo-square.png", alt: STORE.name }] },
  twitter: { card: "summary_large_image" },
  // Paste the codes from Google Search Console and Bing Webmaster Tools here if you verify by HTML tag
  // (not needed if you verify through GoDaddy DNS).
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#19311A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-forest focus:px-4 focus:py-2 focus:text-cotton">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
