"use client";

import Link from "next/link";
import { getDefaultVariant, getPriceRange, isApparel, isPurchasable, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { formatMoney } from "@/lib/money";
import { ProductVisual } from "./ProductVisual";
import { Swatches } from "./Swatches";
import { PACK_NOUN, PACK_TIERS, packGroupFor } from "@/lib/multipack";

export function organicLabel(p: Product) {
  if (isApparel(p)) return p.organicPercent == null ? "Organic cotton" : `${p.organicPercent}% organic cotton`;
  return p.organicPercent == null ? "Organic ingredients" : `${p.organicPercent}% organic ingredients`;
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { min, max } = getPriceRange(product);
  const def = getDefaultVariant(product);
  const live = isPurchasable(product);
  const needsSize = product.optionNames.includes("Size");
  const href = `/products/${product.slug}`;

  return (
    <article className="group flex flex-col">
      <Link href={href} className="relative block overflow-hidden rounded-lg">
        <div className={`transition-transform duration-500 group-hover:scale-[1.03] ${live ? "" : "opacity-60 grayscale-[30%]"}`}>
          <ProductVisual product={product} hoverBack />
        </div>
        {!live && <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs text-cotton">Coming soon</span>}
        {live && product.inventory && <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-xs text-forest">Limited stock</span>}
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-xl">
            <Link href={href} className="hover:underline">{product.name}</Link>
          </h3>
          <p className="shrink-0 text-sm tabular-nums">{min === max ? formatMoney(min) : `From ${formatMoney(min)}`}</p>
        </div>
        <p className="mt-1 text-sm text-ink-soft">{product.tagline}</p>
        {live && packGroupFor(product.category) && (() => {
          const g = packGroupFor(product.category)!;
          const t = PACK_TIERS[g][0];
          return <p className="mt-1 text-xs font-medium text-forest">Any {t.min}+ {PACK_NOUN[g][1]} save {t.pct}%</p>;
        })()}
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-wider text-forest-600">{live || isApparel(product) ? organicLabel(product) : "In development"}</p>
          <Swatches product={product} />
        </div>
        {!live ? (
          <Link href={href} className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full border border-ink/15 text-sm text-ink-muted hover:border-forest hover:text-forest">{isApparel(product) ? "Coming soon · Notify me" : "Coming soon"}</Link>
        ) : needsSize ? (
          // Apparel needs a size, so send shoppers to the product page instead of guessing.
          <Link href={href} className="btn-outline mt-4 w-full">Choose colour & size</Link>
        ) : (
          <button
            onClick={() => addItem(product.id, def.id)}
            className="btn-outline mt-4 w-full"
            aria-label={`Add ${product.name}, ${Object.values(def.options).join(", ")}, to cart`}
          >
            Quick add · {Object.values(def.options)[0]}
          </button>
        )}
      </div>
    </article>
  );
}
