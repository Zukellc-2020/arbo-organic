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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arboorganic.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${STORE.name}: Organic cotton tees & hoodies`, template: `%s · ${STORE.name}` },
  description: `${STORE.mission} Organic cotton tees and hoodies with our embroidered leaf mark, in limited stock.`,
  openGraph: { type: "website", siteName: STORE.name, url: siteUrl },
};

export const viewport: Viewport = { themeColor: "#19311A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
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
