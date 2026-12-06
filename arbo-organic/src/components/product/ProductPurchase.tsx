"use client";

import { useMemo, useState } from "react";
import { getDefaultVariant, getStock, isPurchasable, type Product, type Variant } from "@/data/products";
import { getProductPhoto } from "@/data/productImages";
import { organicLabel } from "./ProductCard";
import { useCart } from "@/context/CartContext";
import { formatMoney } from "@/lib/money";
import { STORE } from "@/lib/config";
import { QuantityStepper } from "@/components/cart/QuantityStepper";
import { ProductVisual } from "./ProductVisual";
import { DeliveryEstimate } from "./DeliveryEstimate";
import { PackLadder } from "./PackLadder";
import { NotifyMe } from "./NotifyMe";

/** Find the variant that matches every selected option. */
function matchVariant(product: Product, selected: Record<string, string>): Variant | undefined {
  return product.variants.find((v) => product.optionNames.every((name) => v.options[name] === selected[name]));
}

export function ProductPurchase({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selected, setSelected] = useState<Record<string, string>>(() => ({ ...getDefaultVariant(product).options }));
  const [qty, setQty] = useState(1);
  const [view, setView] = useState<"front" | "back">("front");
  const photo = getProductPhoto(product, selected.Color);

  const optionValues = useMemo(
    () =>
      product.optionNames.map((name) => ({
        name,
        values: Array.from(new Set(product.variants.map((v) => v.options[name]))),
      })),
    [product],
  );

  const variant = matchVariant(product, selected);
  const live = isPurchasable(product);
  const stock = variant ? getStock(product, variant) : 0;
  const available = live && !!variant?.inStock && stock > 0;

  /** A value is selectable if some in-stock variant has it together with the other current selections. */
  const isValueAvailable = (name: string, value: string) =>
    !!matchVariant(product, { ...selected, [name]: value })?.inStock;

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="overflow-hidden rounded-xl border border-ink/5">
          <ProductVisual product={product} size="lg" accent={Object.values(selected).join(" · ")} color={selected.Color} side={view} />
        </div>
        {photo?.back && (
          <div className="mt-3 flex gap-3" role="group" aria-label="Choose a view">
            {(["front", "back"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setView(s)}
                aria-pressed={view === s}
                className={`w-20 overflow-hidden rounded-md border-2 transition ${view === s ? "border-forest" : "border-transparent opacity-70 hover:opacity-100"}`}
              >
                <ProductVisual product={product} size="sm" color={selected.Color} side={s} />
                <span className="sr-only">{s === "front" ? "Front view" : "Back view"}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="eyebrow text-forest-600">{product.netContents}</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{product.name}</h1>
        <p className="mt-3 text-lg text-ink-soft">{product.tagline}</p>

        <div className="mt-6 flex items-baseline gap-3">
          <span className="text-2xl tabular-nums">{variant ? formatMoney(variant.price) : "—"}</span>
          {variant?.compareAtPrice && (
            <>
              <span className="text-ink-muted line-through tabular-nums">{formatMoney(variant.compareAtPrice)}</span>
              <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-xs font-medium text-forest">
                Save {formatMoney(variant.compareAtPrice - variant.price)}
              </span>
            </>
          )}
        </div>

        <p className="mt-6 leading-relaxed text-ink-soft">{product.description}</p>

        {live && variant && <PackLadder product={product} unitPrice={variant.price} />}

        {product.certifications && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Certifications">
            {product.certifications.map((c) => (
              <li key={c} className="rounded-full border border-forest/25 bg-forest-50 px-3 py-1 text-xs text-forest">
                {c}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 space-y-6">
          {optionValues.map(({ name, values }) => (
            <fieldset key={name}>
              <legend className="mb-3 text-sm">
                <span className="font-medium">{name}:</span> <span className="text-ink-soft">{selected[name]}</span>
              </legend>
              {name === "Size" && product.fit && <p className="-mt-1 mb-3 text-xs text-ink-muted">{product.fit}</p>}
              <div className="flex flex-wrap gap-2">
                {values.map((value) => {
                  const active = selected[name] === value;
                  const ok = isValueAvailable(name, value);
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelected((s) => ({ ...s, [name]: value }))}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors ${
                        active ? "border-forest bg-forest text-cotton" : "border-ink/20 hover:border-forest"
                      } ${ok ? "" : "line-through opacity-50"}`}
                    >
                      {name === "Color" && product.swatches?.[value] && (
                        <span className="h-4 w-4 rounded-full ring-1 ring-ink/20" style={{ backgroundColor: product.swatches[value] }} aria-hidden />
                      )}
                      {value}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        {live && Number.isFinite(stock) && stock > 0 && (
          <p className="mt-6 text-sm text-forest">
            Limited stock: only {stock} in {selected.Color}. When they&rsquo;re gone, they&rsquo;re gone.
          </p>
        )}

        {!live && <NotifyMe product={product} />}

        {live && <div className="mt-6 flex flex-wrap items-center gap-3">
          <QuantityStepper value={qty} onChange={setQty} label={product.name} max={Number.isFinite(stock) ? Math.max(1, stock) : undefined} />
          <button
            type="button"
            disabled={!available}
            onClick={() => variant && addItem(product.id, variant.id, qty)}
            className="btn-primary flex-1 sm:min-w-[16rem]"
          >
            {!variant ? "Unavailable" : available ? `Add to cart · ${formatMoney(variant.price * qty)}` : "Sold out"}
          </button>
        </div>}

        <div className="mt-5 space-y-2">
          {live && <DeliveryEstimate />}
          <p className="text-sm text-ink-soft">
            Not sure of your size? Email{" "}
            <a href={`mailto:${STORE.supportEmail}?subject=${encodeURIComponent(`Sizing: ${product.name}`)}`} className="text-forest underline underline-offset-2">
              {STORE.supportEmail}
            </a>{" "}
            with your height and usual size. A real person replies within {STORE.replyBusinessDays} business day.
          </p>
        </div>

        <ul className="mt-8 grid gap-3 border-t border-ink/10 pt-6 text-sm text-ink-soft sm:grid-cols-3">
          <li>🌿 {organicLabel(product)}</li>
          <li>📦 Free shipping over {formatMoney(STORE.freeShippingThreshold)}</li>
          <li>↩︎ {STORE.freeSizeExchanges ? "Free size exchanges · " : ""}refund within {STORE.refundBusinessDays} business days</li>
        </ul>

        <ul className="mt-6 space-y-2">
          {product.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm">
              <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-forest" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path d="M4 10.5l4 4 8-9" />
              </svg>
              {h}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
