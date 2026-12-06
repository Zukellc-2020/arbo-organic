import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * POST /api/newsletter — validates the address and returns ok.
 * TODO: forward to your email platform (Klaviyo, Mailchimp, Shopify Email…) here.
 */
export async function POST(req: Request) {
  let email = "";
  let productId: string | undefined;
  let source: string | undefined;
  try {
    ({ email, productId, source } = (await req.json()) as { email: string; productId?: string; source?: string });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  email = (email ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  // Restock alerts carry the product, so the email platform can send one "it's in" email per product.
  console.info("[newsletter] signup", { email, source: source === "restock" ? "restock" : "newsletter", productId: typeof productId === "string" ? productId.slice(0, 60) : undefined });
  return NextResponse.json({ ok: true });
}
