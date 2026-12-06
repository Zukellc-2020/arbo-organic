"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import { getProductById, getVariant, isPurchasable, type Product, type Variant } from "@/data/products";
import { STORE } from "@/lib/config";
import { computePackDiscounts, type AppliedPack, type PackGroup } from "@/lib/multipack";

/**
 * We persist only IDs + quantities. Prices and names are always re-read from the
 * catalog, so a stale localStorage cart can never show (or charge) an old price.
 */
export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface ResolvedLine extends CartLine {
  key: string;
  product: Product;
  variant: Variant;
  lineTotal: number;
}

type Action =
  | { type: "hydrate"; lines: CartLine[] }
  | { type: "add"; line: CartLine }
  | { type: "addMany"; lines: CartLine[] }
  | { type: "setQty"; variantId: string; quantity: number }
  | { type: "remove"; variantId: string }
  | { type: "clear" };

const STORAGE_KEY = "arbo-cart-v1";
const clampQty = (n: number) => Math.max(1, Math.min(STORE.maxQtyPerLine, Math.floor(n)));

function reducer(state: CartLine[], action: Action): CartLine[] {
  switch (action.type) {
    case "hydrate":
      return action.lines;
    case "add": {
      const existing = state.find((l) => l.variantId === action.line.variantId);
      if (existing) {
        return state.map((l) =>
          l.variantId === action.line.variantId ? { ...l, quantity: clampQty(l.quantity + action.line.quantity) } : l,
        );
      }
      return [...state, { ...action.line, quantity: clampQty(action.line.quantity) }];
    }
    case "addMany":
      return action.lines.reduce((s, line) => reducer(s, { type: "add", line }), state);
    case "setQty":
      if (action.quantity <= 0) return state.filter((l) => l.variantId !== action.variantId);
      return state.map((l) => (l.variantId === action.variantId ? { ...l, quantity: clampQty(action.quantity) } : l));
    case "remove":
      return state.filter((l) => l.variantId !== action.variantId);
    case "clear":
      return [];
  }
}

/** Drop anything malformed or no longer in the catalog. */
function sanitize(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((l) => {
    if (!l || typeof l !== "object") return [];
    const { productId, variantId, quantity } = l as Record<string, unknown>;
    if (typeof productId !== "string" || typeof variantId !== "string" || typeof quantity !== "number") return [];
    const product = getProductById(productId);
    if (!product || !getVariant(product, variantId) || !isPurchasable(product)) return [];
    return [{ productId, variantId, quantity: clampQty(quantity) }];
  });
}

interface CartContextValue {
  lines: ResolvedLine[];
  itemCount: number;
  /** Before multi-pack discounts. */
  subtotal: number;
  packDiscounts: AppliedPack[];
  /** Items per pack group in the cart (tees, hoodies), for "add 1 more to save" nudges. */
  packCounts: Map<PackGroup, number>;
  discountTotal: number;
  /** subtotal − discounts; what free shipping is measured against. */
  total: number;
  amountToFreeShipping: number;
  hydrated: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string, variantId: string, quantity?: number) => void;
  addItems: (items: { productId: string; variantId: string; quantity?: number }[]) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, []);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Load once on mount (localStorage is unavailable during SSR).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "hydrate", lines: sanitize(JSON.parse(raw)) });
    } catch {
      /* private mode / corrupted value — start with an empty cart */
    }
    setHydrated(true);
  }, []);

  // Save on every change, but only after hydration so we don't overwrite the stored cart with [].
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked — cart still works for this visit */
    }
  }, [state, hydrated]);

  // Keep multiple open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try {
        dispatch({ type: "hydrate", lines: sanitize(e.newValue ? JSON.parse(e.newValue) : []) });
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const lines = useMemo<ResolvedLine[]>(
    () =>
      state.flatMap((l) => {
        const product = getProductById(l.productId);
        const variant = product && getVariant(product, l.variantId);
        if (!product || !variant) return [];
        return [{ ...l, key: l.variantId, product, variant, lineTotal: variant.price * l.quantity }];
      }),
    [state],
  );

  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);
  const { applied: packDiscounts, counts: packCounts, total: discountTotal } = useMemo(
    () => computePackDiscounts(lines.map((l) => ({ category: l.product.category, unitPrice: l.variant.price, quantity: l.quantity }))),
    [lines],
  );
  const total = subtotal - discountTotal;

  const addItem = useCallback((productId: string, variantId: string, quantity = 1) => {
    dispatch({ type: "add", line: { productId, variantId, quantity } });
    setIsOpen(true);
  }, []);
  const addItems = useCallback((items: { productId: string; variantId: string; quantity?: number }[]) => {
    dispatch({ type: "addMany", lines: items.map((i) => ({ ...i, quantity: i.quantity ?? 1 })) });
    setIsOpen(true);
  }, []);
  const updateQuantity = useCallback((variantId: string, quantity: number) => dispatch({ type: "setQty", variantId, quantity }), []);
  const removeItem = useCallback((variantId: string) => dispatch({ type: "remove", variantId }), []);
  const clearCart = useCallback(() => dispatch({ type: "clear" }), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value: CartContextValue = {
    lines,
    itemCount,
    subtotal,
    packDiscounts,
    packCounts,
    discountTotal,
    total,
    amountToFreeShipping: Math.max(0, STORE.freeShippingThreshold - total),
    hydrated,
    isOpen,
    openCart,
    closeCart,
    addItem,
    addItems,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
