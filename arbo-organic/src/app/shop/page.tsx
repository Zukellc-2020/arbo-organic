import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "./ShopClient";

export const metadata: Metadata = {
  title: "Shop all",
  description: "Organic cotton tees and hoodies, embroidered with the Arbo Organic leaf mark. Body care coming soon.",
};

export default function ShopPage() {
  return (
    <div className="container-page py-14">
      <p className="eyebrow text-forest-600">Shop</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">The full collection</h1>
      <p className="mt-3 max-w-xl text-ink-soft">Organic cotton tees and hoodies in limited stock. Body care is coming soon.</p>
      <Suspense fallback={<div className="mt-10 h-96" />}>
        <ShopClient />
      </Suspense>
    </div>
  );
}
