"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORY_LABELS, getPriceRange, isPurchasable, products, type Category } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

type Sort = "featured" | "price-asc" | "price-desc" | "organic";
const SORTS: Record<Sort, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  organic: "Most organic",
};

/** Filters live in the URL, so filtered views can be shared, bookmarked and used with the back button. */
export function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const category = (params.get("category") as Category | null) ?? null;
  const concerns = params.getAll("concern");
  const sort = (params.get("sort") as Sort | null) ?? "featured";

  const update = (mutate: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(params.toString());
    mutate(next);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const list = products.filter(
      (p) => (!category || p.category === category) && concerns.every((c) => p.concerns.includes(c)),
    );
    const byMin = (p: (typeof products)[number]) => getPriceRange(p).min;
    if (sort === "price-asc") list.sort((a, b) => byMin(a) - byMin(b));
    if (sort === "price-desc") list.sort((a, b) => byMin(b) - byMin(a));
    if (sort === "organic") list.sort((a, b) => (b.organicPercent ?? 0) - (a.organicPercent ?? 0));
    // In-stock products first, coming-soon last.
    return list.sort((a, b) => Number(isPurchasable(b)) - Number(isPurchasable(a)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, concerns.join("|"), sort]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition-colors ${active ? "border-forest bg-forest text-cotton" : "border-ink/20 hover:border-forest"}`;

  const hasFilters = !!category || concerns.length > 0;
  // Only features that exist among products in the chosen category.
  const featureList = Array.from(
    new Set(products.filter((p) => !category || p.category === category).flatMap((p) => p.concerns)),
  ).sort();

  const filters = (
    <div className="space-y-8">
        <fieldset>
          <legend className="eyebrow mb-3 text-ink-muted">Category</legend>
          <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
            <button className={chip(!category)} aria-pressed={!category} onClick={() => update((p) => p.delete("category"))}>
              All
            </button>
            {(Object.keys(CATEGORY_LABELS) as Category[]).filter((c) => products.some((p) => p.category === c)).map((c) => (
              <button key={c} className={chip(category === c)} aria-pressed={category === c} onClick={() => update((p) => p.set("category", c))}>
                {CATEGORY_LABELS[c]}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="eyebrow mb-3 text-ink-muted">Features</legend>
          <div className="space-y-2.5">
            {featureList.map((c) => {
              const checked = concerns.includes(c);
              return (
                <label key={c} className="flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      update((p) => {
                        const next = checked ? concerns.filter((x) => x !== c) : [...concerns, c];
                        p.delete("concern");
                        next.forEach((x) => p.append("concern", x));
                      })
                    }
                    className="h-4 w-4 rounded border-ink/30 accent-forest"
                  />
                  {c}
                </label>
              );
            })}
          </div>
        </fieldset>

        {hasFilters && (
          <button className="text-sm text-forest underline underline-offset-4" onClick={() => update((p) => { p.delete("category"); p.delete("concern"); })}>
            Clear filters
          </button>
        )}
    </div>
  );

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[15rem_1fr]">
      <details className="group lg:hidden" open={hasFilters}>
        <summary className="flex cursor-pointer list-none items-center justify-between rounded-full border border-ink/20 px-5 py-3 text-sm">
          <span>Filter{hasFilters ? ` (${(category ? 1 : 0) + concerns.length})` : ""}</span>
          <span aria-hidden className="transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="pt-6">{filters}</div>
      </details>
      <aside aria-label="Filters" className="hidden space-y-8 lg:block">{filters}</aside>

      <div>
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
          <p className="text-sm text-ink-muted" aria-live="polite">
            {results.length} {results.length === 1 ? "product" : "products"}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-ink-muted">Sort</span>
            <select
              value={sort}
              onChange={(e) => update((p) => (e.target.value === "featured" ? p.delete("sort") : p.set("sort", e.target.value)))}
              className="rounded-full border border-ink/20 bg-cream px-3 py-2"
            >
              {(Object.keys(SORTS) as Sort[]).map((s) => (
                <option key={s} value={s}>{SORTS[s]}</option>
              ))}
            </select>
          </label>
        </div>

        {results.length === 0 ? (
          <div className="rounded-2xl bg-cotton p-12 text-center">
            <p className="font-serif text-2xl">Nothing matches every filter.</p>
            <p className="mt-2 text-ink-soft">Try removing one, or browse the whole collection.</p>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
