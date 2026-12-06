"use client";

import { useCart } from "@/context/CartContext";
import { formatMoney } from "@/lib/money";
import { PACK_NOUN, PACK_TIERS, nextTier, packGroupFor, packUnitPrice, tierFor } from "@/lib/multipack";
import type { Product } from "@/data/products";

/** "Buy more, save more" price ladder for a product, aware of what's already in the cart. */
export function PackLadder({ product, unitPrice }: { product: Product; unitPrice: number }) {
  const { packCounts, hydrated } = useCart();
  const group = packGroupFor(product.category);
  if (!group) return null;

  const [one, many] = PACK_NOUN[group];
  const inCart = hydrated ? packCounts.get(group) ?? 0 : 0;
  const current = tierFor(group, inCart);
  const next = nextTier(group, inCart);
  const steps = [{ min: 1, pct: 0 }, ...PACK_TIERS[group]];

  return (
    <section className="mt-6 rounded-xl border border-forest/20 bg-forest-50/60 p-4" aria-label="Multi-pack pricing">
      <p className="text-sm font-medium text-forest">Buy more, save more: mix any colours, sizes and styles of {many}</p>
      <ol className="mt-3 grid grid-cols-3 gap-2">
        {steps.map((t, i) => {
          const reached = current ? t.min === current.min : false;
          const label = i === steps.length - 1 ? `${t.min}+` : t.pct === 0 ? "1" : `${t.min}–${steps[i + 1].min - 1}`;
          return (
            <li key={t.min} className={`rounded-lg border px-3 py-2 text-center ${reached ? "border-forest bg-forest text-cotton" : "border-ink/10 bg-cream"}`}>
              <p className="text-xs uppercase tracking-wider opacity-80">
                {label} {t.min === 1 ? one : many}
              </p>
              <p className="mt-0.5 text-base tabular-nums">
                {formatMoney(packUnitPrice(unitPrice, t.pct ? t : null))}
                <span className="text-xs opacity-80"> each</span>
              </p>
              <p className="text-xs opacity-80">{t.pct ? `save ${t.pct}%` : "regular price"}</p>
            </li>
          );
        })}
      </ol>
      {inCart > 0 && (
        <p className="mt-3 text-xs text-ink-soft" aria-live="polite">
          {inCart} {inCart === 1 ? one : many} in your cart
          {current ? `, ${current.pct}% off applied` : ""}
          {next ? `. Add ${next.needed} more to save ${next.pct}%.` : "."}
        </p>
      )}
    </section>
  );
}
