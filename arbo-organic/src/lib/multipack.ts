/**
 * Mix-and-match multi-pack pricing.
 *
 * Any colours and sizes within a group count toward the pack, so stock never has to be
 * split into fixed pack SKUs. The cart and /api/checkout both price through these functions,
 * so the price a shopper sees is exactly the price Stripe charges.
 *
 * Profit per order at each tier is modelled in the "Multi-packs" tab of the inventory plan.
 * Market check (Dec 2026): Colorful Standard 3-pack tees 20% off; Organic Basics 3-pack 15%,
 * 6-pack 30%; Jungmaven 15% off 3+ items.
 */
import type { Category } from "@/data/products";

export type PackGroup = "tees" | "hoodies";

export interface PackTier {
  min: number;
  pct: number;
}

export const PACK_TIERS: Record<PackGroup, PackTier[]> = {
  tees: [
    { min: 3, pct: 15 },
    { min: 5, pct: 20 },
  ],
  hoodies: [
    { min: 2, pct: 10 },
    { min: 3, pct: 15 },
  ],
};

export const PACK_NOUN: Record<PackGroup, [singular: string, plural: string]> = {
  tees: ["tee", "tees"],
  hoodies: ["hoodie or sweatshirt", "hoodies & sweatshirts"],
};

export function packGroupFor(category: Category): PackGroup | null {
  if (category === "tees" || category === "long-sleeves") return "tees";
  if (category === "hoodies" || category === "sweatshirts") return "hoodies";
  return null;
}

/** The best tier reached with `count` items, or null. */
export function tierFor(group: PackGroup, count: number): PackTier | null {
  return [...PACK_TIERS[group]].reverse().find((t) => count >= t.min) ?? null;
}

/** The next tier above `count`, with how many more items reach it. */
export function nextTier(group: PackGroup, count: number): (PackTier & { needed: number }) | null {
  const t = PACK_TIERS[group].find((x) => count < x.min);
  return t ? { ...t, needed: t.min - count } : null;
}

/** Discounted unit price in cents, rounded to the cent. Used line by line by cart and checkout. */
export function packUnitPrice(unitPrice: number, tier: PackTier | null) {
  return tier ? Math.round(unitPrice * (1 - tier.pct / 100)) : unitPrice;
}

export interface PackLine {
  category: Category;
  unitPrice: number; // cents
  quantity: number;
}

export interface AppliedPack {
  group: PackGroup;
  count: number;
  tier: PackTier;
  discount: number; // cents
}

/** Counts items per group, finds each group's tier, and totals the saving. */
export function computePackDiscounts(lines: PackLine[]) {
  const counts = new Map<PackGroup, number>();
  for (const l of lines) {
    const g = packGroupFor(l.category);
    if (g) counts.set(g, (counts.get(g) ?? 0) + l.quantity);
  }
  const applied: AppliedPack[] = [];
  counts.forEach((count, group) => {
    const tier = tierFor(group, count);
    if (!tier) return;
    const discount = lines
      .filter((l) => packGroupFor(l.category) === group)
      .reduce((s, l) => s + (l.unitPrice - packUnitPrice(l.unitPrice, tier)) * l.quantity, 0);
    applied.push({ group, count, tier, discount });
  });
  return { applied, counts, total: applied.reduce((s, a) => s + a.discount, 0) };
}
