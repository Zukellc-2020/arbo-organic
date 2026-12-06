"use client";

import type { CartLine } from "@/context/CartContext";

/** POST the cart (IDs + quantities only) to our API and redirect to Stripe's hosted page. */
export async function startCheckout(lines: CartLine[]) {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: lines.map(({ productId, variantId, quantity }) => ({ productId, variantId, quantity })),
    }),
  });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !data.url) throw new Error(data.error ?? "We couldn't start checkout. Please try again.");
  window.location.assign(data.url);
}
