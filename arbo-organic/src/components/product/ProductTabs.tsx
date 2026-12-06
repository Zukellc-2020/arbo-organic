"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { isApparel as isApparelProduct, type Product } from "@/data/products";
import { STORE } from "@/lib/config";
import { formatMoney } from "@/lib/money";

export function ProductTabs({ product }: { product: Product }) {
  const isApparel = isApparelProduct(product);
  const tabs = [
    { id: "ingredients", label: isApparel ? "Materials" : "Ingredients" },
    { id: "usage", label: isApparel ? "Fit & sizing" : "How to use" },
    { id: "care", label: "Care & shipping" },
  ] as const;
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("ingredients");
  const base = useId();

  // Arrow-key navigation per WAI-ARIA tabs pattern.
  const onKeyDown = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === active);
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      setActive(next.id);
      document.getElementById(`${base}-tab-${next.id}`)?.focus();
    }
  };

  const organicCount = product.ingredients.filter((i) => i.organic).length;

  return (
    <section className="mt-20" aria-label="Product details">
      <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-ink/15" onKeyDown={onKeyDown}>
        {tabs.map((t) => (
          <button
            key={t.id}
            id={`${base}-tab-${t.id}`}
            role="tab"
            aria-selected={active === t.id}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            className={`-mb-px whitespace-nowrap border-b-2 px-5 py-3 text-sm transition-colors ${
              active === t.id ? "border-forest font-medium text-forest" : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${base}-panel-${active}`} aria-labelledby={`${base}-tab-${active}`} className="py-8">
        {active === "ingredients" && (
          <div>
            {product.organicPercent != null && (
            <div className="max-w-md">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{product.organicPercent}% organic by weight</span>
                <span className="text-ink-muted">{organicCount} of {product.ingredients.length} {isApparel ? "materials" : "ingredients"} organic</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-cotton-dark">
                <div className="h-full rounded-full bg-forest" style={{ width: `${product.organicPercent}%` }} />
              </div>
            </div>
            )}
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead className="text-xs uppercase tracking-wider text-ink-muted">
                  <tr className="border-b border-ink/10">
                    <th className="py-3 pr-4 font-medium">{isApparel ? "Material" : "Ingredient"}</th>
                    <th className="py-3 pr-4 font-medium">Why it&rsquo;s here</th>
                    <th className="py-3 pr-4 font-medium">Origin</th>
                    <th className="py-3 font-medium">Organic</th>
                  </tr>
                </thead>
                <tbody>
                  {product.ingredients.map((ing) => (
                    <tr key={ing.name} className="border-b border-ink/5 align-top">
                      <td className="py-3 pr-4">
                        <span className="font-medium">{ing.name}</span>
                        {ing.inci && <span className="block text-xs italic text-ink-muted">{ing.inci}</span>}
                      </td>
                      <td className="py-3 pr-4 text-ink-soft">{ing.purpose}</td>
                      <td className="py-3 pr-4 text-ink-soft">{ing.origin ?? "—"}</td>
                      <td className="py-3">
                        {ing.organic ? (
                          <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-xs font-medium text-forest">Organic</span>
                        ) : (
                          <span className="text-xs text-ink-muted">Conventional</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-ink-muted">
              Full list, nothing hidden. We name every non-organic ingredient and why it&rsquo;s needed. {product.ingredients.some((i) => i.name.endsWith("*")) && "*Used in processing; not present in the finished product."}
            </p>
          </div>
        )}

        {active === "usage" && (
          <ol className="max-w-2xl list-decimal space-y-3 pl-5 text-ink-soft marker:text-forest">
            {product.usage.map((u) => <li key={u}>{u}</li>)}
          </ol>
        )}

        {active === "care" && (
          <div className="grid max-w-4xl gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-xl">Care</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft">
                {product.care.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl">Shipping & returns</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft">
                <li>Free US shipping over {formatMoney(STORE.freeShippingThreshold)}; otherwise {formatMoney(STORE.flatShipping)} flat.</li>
                <li>Ships in 1–2 business days. US addresses only, so there are no customs or import fees.</li>
                <li>Free size exchanges: we email you a prepaid label.</li>
                <li>{STORE.returnDays}-day returns on unworn items. Your refund is issued within {STORE.refundBusinessDays} business days of the return reaching us, and we email you when it&rsquo;s sent.</li>
                <li>No final-sale items, no shipping-protection add-ons, no subscriptions.</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
