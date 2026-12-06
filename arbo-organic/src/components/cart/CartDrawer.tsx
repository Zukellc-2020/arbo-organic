"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatMoney } from "@/lib/money";
import { startCheckout } from "@/lib/checkout";
import { STORE } from "@/lib/config";
import { FreeShippingBar } from "./FreeShippingBar";
import { PACK_NOUN, nextTier, type PackGroup } from "@/lib/multipack";
import { QuantityStepper } from "./QuantityStepper";
import { ProductVisual } from "@/components/product/ProductVisual";

export function CartDrawer() {
  const { isOpen, closeCart, lines, subtotal, total, packDiscounts, packCounts, itemCount, updateQuantity, removeItem } = useCart();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape to close, lock page scroll, move focus into the drawer.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, closeCart]);

  useEffect(() => setError(null), [lines.length]);

  if (!isOpen) return null;

  const onCheckout = async () => {
    setPending(true);
    setError(null);
    try {
      await startCheckout(lines);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setPending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 animate-fade-in bg-ink/40" onClick={closeCart} aria-hidden />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in flex-col bg-cream shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 id="cart-title" className="font-serif text-2xl">
            Your cart <span className="font-sans text-base text-ink-muted">({itemCount})</span>
          </h2>
          <button ref={closeRef} onClick={closeCart} className="rounded-full p-2 hover:bg-cotton" aria-label="Close cart">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div className="border-b border-ink/10 px-6 py-4">
          <FreeShippingBar subtotal={total} />
          {Array.from(packCounts.entries()).map(([group, count]: [PackGroup, number]) => {
            const next = nextTier(group, count);
            if (!next) return null;
            const [one, many] = PACK_NOUN[group];
            return (
              <p key={group} className="mt-3 rounded-md bg-forest-50 px-3 py-2 text-sm text-forest" aria-live="polite">
                Add {next.needed} more {next.needed === 1 ? one : many} (any colour or size) to save {next.pct}% on all your {many}.
              </p>
            );
          })}
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="font-serif text-xl">Your cart is empty.</p>
            <p className="text-sm text-ink-soft">Start with a bestseller: any 3 tees save 15%.</p>
            <Link href="/shop" onClick={closeCart} className="btn-primary">
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-4 py-5">
                  <Link href={`/products/${line.product.slug}`} onClick={closeCart} className="w-20 shrink-0 overflow-hidden rounded-md">
                    <ProductVisual product={line.product} size="sm" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <div>
                        <Link href={`/products/${line.product.slug}`} onClick={closeCart} className="font-medium hover:underline">
                          {line.product.name}
                        </Link>
                        <p className="text-xs text-ink-muted">{Object.values(line.variant.options).join(" · ")}</p>
                      </div>
                      <p className="text-sm tabular-nums">{formatMoney(line.lineTotal)}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <QuantityStepper size="sm" value={line.quantity} label={line.product.name} onChange={(n) => updateQuantity(line.variantId, n)} />
                      <button onClick={() => removeItem(line.variantId)} className="text-xs text-ink-muted underline underline-offset-2 hover:text-ink">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-ink/10 px-6 py-5">
              <div className="flex justify-between text-base">
                <span>Subtotal</span>
                <span className={`tabular-nums ${packDiscounts.length ? "text-ink-muted" : "font-medium"}`}>{formatMoney(subtotal)}</span>
              </div>
              {packDiscounts.map((p) => (
                <div key={p.group} className="mt-1 flex justify-between text-sm text-forest">
                  <span>
                    Multi-pack: {p.count} {PACK_NOUN[p.group][1]} · {p.tier.pct}% off
                  </span>
                  <span className="tabular-nums">−{formatMoney(p.discount)}</span>
                </div>
              ))}
              {packDiscounts.length > 0 && (
                <div className="mt-2 flex justify-between border-t border-ink/10 pt-2 text-base">
                  <span>Total</span>
                  <span className="font-medium tabular-nums">{formatMoney(total)}</span>
                </div>
              )}
              <p className="mt-1 text-xs text-ink-muted">
                Shipping: {total >= STORE.freeShippingThreshold ? "Free" : `${formatMoney(STORE.flatShipping)} flat`} · Sales tax calculated at checkout where it applies.
                <br />
                No hidden fees: no shipping protection, no add-ons, nothing final sale.
              </p>
              {error && (
                <p role="alert" className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">
                  {error}
                </p>
              )}
              <button onClick={onCheckout} disabled={pending} className="btn-primary mt-4 w-full">
                {pending ? "Redirecting to secure checkout…" : "Checkout"}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                Secure checkout by Stripe · Apple Pay & Google Pay accepted
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
