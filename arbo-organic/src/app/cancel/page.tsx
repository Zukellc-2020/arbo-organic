"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CancelPage() {
  const { openCart, itemCount, hydrated } = useCart();
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="font-serif text-4xl md:text-5xl">No worries. Your cart is saved.</h1>
      <p className="mt-4 max-w-md text-lg text-ink-soft">
        You weren&rsquo;t charged. Everything is still in your cart, ready when you are.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {hydrated && itemCount > 0 && (
          <button onClick={openCart} className="btn-primary">Return to cart ({itemCount})</button>
        )}
        <Link href="/shop" className="btn-outline">Continue shopping</Link>
      </div>
    </div>
  );
}
