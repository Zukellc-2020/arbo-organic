import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getProductById, getStock, getVariant, isPurchasable } from "@/data/products";
import { STORE } from "@/lib/config";
import { computePackDiscounts, packGroupFor, packUnitPrice } from "@/lib/multipack";
import type { Product, Variant } from "@/data/products";

export const runtime = "nodejs";

interface IncomingItem {
  productId: unknown;
  variantId: unknown;
  quantity: unknown;
}

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

/**
 * POST /api/checkout
 * Body: { items: [{ productId, variantId, quantity }] }
 *
 * SECURITY: the client sends only IDs and quantities. Prices, names and
 * shipping are looked up here on the server, so a shopper can't edit
 * localStorage or the request to change what they pay.
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret || secret.includes("replace_me")) {
    return bad("Checkout isn't configured yet. Add STRIPE_SECRET_KEY to .env.local.", 500);
  }

  let body: { items?: IncomingItem[] };
  try {
    body = await req.json();
  } catch {
    return bad("Invalid request body.");
  }

  const items = body.items;
  if (!Array.isArray(items) || items.length === 0) return bad("Your cart is empty.");
  if (items.length > 50) return bad("Too many items in one order.");

  const valid: { product: Product; variant: Variant; qty: number }[] = [];
  // Units requested per product+colour, checked against limited-stock inventory.
  const perColour = new Map<string, { label: string; qty: number; stock: number }>();

  for (const item of items) {
    const product = typeof item.productId === "string" ? getProductById(item.productId) : undefined;
    const variant = product && typeof item.variantId === "string" ? getVariant(product, item.variantId) : undefined;
    const qty = Number(item.quantity);

    if (!product || !variant) return bad("One of the items in your cart is no longer available. Please refresh and try again.");
    if (!Number.isInteger(qty) || qty < 1 || qty > STORE.maxQtyPerLine) return bad(`Quantities must be between 1 and ${STORE.maxQtyPerLine}.`);
    if (!isPurchasable(product)) return bad(`${product.name} is coming soon and can't be ordered yet.`);
    const colourKey = `${product.id}:${variant.options.Color ?? "-"}`;
    const entry = perColour.get(colourKey) ?? { label: `${product.name}${variant.options.Color ? ` in ${variant.options.Color}` : ""}`, qty: 0, stock: getStock(product, variant) };
    entry.qty += qty;
    perColour.set(colourKey, entry);
    if (entry.qty > entry.stock) return bad(`Only ${entry.stock} of ${entry.label} are available. Please lower the quantity.`, 409);
    if (!variant.inStock) return bad(`${product.name} (${Object.values(variant.options).join(", ")}) just sold out.`, 409);

    valid.push({ product, variant, qty });
  }

  // Multi-pack pricing: same functions as the cart, applied per line so receipts and refunds show real item prices.
  const packs = computePackDiscounts(valid.map((v) => ({ category: v.product.category, unitPrice: v.variant.price, quantity: v.qty })));
  const tierOf = (p: Product) => {
    const g = packGroupFor(p.category);
    return g ? packs.applied.find((a) => a.group === g)?.tier ?? null : null;
  };
  // Stripe Tax: prices are shown before tax and sales tax is added at checkout ("exclusive").
  // automatic_tax stays off until STRIPE_TAX_ENABLED=true, because Stripe rejects it before Tax is set up
  // (head office address in Dashboard > Tax > Settings). Tax is only collected where you have an active registration.
  const taxEnabled = process.env.STRIPE_TAX_ENABLED === "true";
  // Optional: a product tax code from Stripe's list (docs.stripe.com/tax/tax-codes). If unset, the preset
  // tax code in Tax Settings is used.
  const taxCode = process.env.STRIPE_TAX_CODE_APPAREL?.trim() || undefined;
  let subtotal = 0;
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = valid.map(({ product, variant, qty }) => {
    const tier = tierOf(product);
    const unit = packUnitPrice(variant.price, tier);
    subtotal += unit * qty;
    return {
      quantity: qty,
      price_data: {
        currency: STORE.currency,
        unit_amount: unit,
        tax_behavior: "exclusive",
        product_data: {
          ...(taxCode ? { tax_code: taxCode } : {}),
          name: `${STORE.name} ${product.name}${tier ? ` (multi-pack ${tier.pct}% off)` : ""}`,
          description: Object.values(variant.options).join(" · "),
          metadata: { productId: product.id, variantId: variant.id, sku: variant.sku, listPrice: String(variant.price) },
        },
      },
    };
  });

  const freeShipping = subtotal >= STORE.freeShippingThreshold;
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? req.headers.get("origin") ?? new URL(req.url).origin;

  try {
    const stripe = new Stripe(secret);

    const session = await stripe.checkout.sessions.create({
      allow_promotion_codes: true,
      mode: "payment",
      line_items: lineItems,
      // Card, Apple Pay, Google Pay, Link etc. are controlled from the Stripe dashboard (dynamic payment methods).
      shipping_address_collection: { allowed_countries: ["US"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: freeShipping ? 0 : STORE.flatShipping, currency: STORE.currency },
            tax_behavior: "exclusive",
            display_name: freeShipping ? "Free standard shipping" : "Standard shipping",
            delivery_estimate: { minimum: { unit: "business_day", value: 3 }, maximum: { unit: "business_day", value: 6 } },
          },
        },
      ],
      phone_number_collection: { enabled: false },
      // Uses the shipping address collected above to work out sales tax.
      automatic_tax: { enabled: taxEnabled },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
      metadata: {
        // Compact copy of the order for fulfillment webhooks (Stripe caps values at 500 chars).
        skus: lineItems
          .map((l) => `${(l.price_data?.product_data?.metadata as Record<string, string>).sku}x${l.quantity}`)
          .join(",")
          .slice(0, 500),
      },
    });

    if (!session.url) return bad("Stripe did not return a checkout URL.", 502);
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] Stripe error", err);
    return bad("We couldn't reach our payment provider. Please try again in a moment.", 502);
  }
}
