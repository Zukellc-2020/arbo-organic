import type { Metadata } from "next";
import Link from "next/link";
import Stripe from "stripe";
import { LeafMark } from "@/components/brand/Logo";
import { formatMoney } from "@/lib/money";
import { STORE } from "@/lib/config";
import { ClearCart } from "./ClearCart";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };
export const dynamic = "force-dynamic";

async function getSession(id?: string) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!id || !key || !id.startsWith("cs_")) return null;
  try {
    return await new Stripe(key).checkout.sessions.retrieve(id);
  } catch {
    return null;
  }
}

export default async function SuccessPage({ searchParams }: { searchParams: { session_id?: string } }) {
  const session = await getSession(searchParams.session_id);
  const paid = session?.payment_status === "paid";
  // Newer Stripe API versions move shipping details under collected_information.
  const shipping =
    (session as unknown as { collected_information?: { shipping_details?: Stripe.Checkout.Session.ShippingDetails | null } } | null)
      ?.collected_information?.shipping_details ??
    (session as unknown as { shipping_details?: Stripe.Checkout.Session.ShippingDetails | null } | null)?.shipping_details ??
    null;

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      {/* Only clear the cart when Stripe confirms the payment (or we couldn't check, e.g. no key in dev). */}
      {(paid || !session) && <ClearCart />}
      <LeafMark className="h-14 w-14 text-forest" />
      <h1 className="mt-6 font-serif text-4xl md:text-5xl">Thank you{session?.customer_details?.name ? `, ${session.customer_details.name.split(" ")[0]}` : ""}.</h1>
      <p className="mt-4 max-w-md text-lg text-ink-soft">
        Your order is confirmed{session?.customer_details?.email ? ` and a receipt is on its way to ${session.customer_details.email}` : ""}. We&rsquo;ll email
        tracking as soon as it ships, usually within 1–2 business days.
      </p>
      {shipping?.address && (
        // Shown so a wrong address (e.g. a wallet that filled in the billing address) is caught before it ships.
        <div className="mt-6 rounded-xl border border-ink/10 bg-white/60 px-6 py-4 text-left text-sm">
          <p className="font-medium">Shipping to</p>
          <p className="mt-1 text-ink-soft">
            {shipping.name}
            <br />
            {[shipping.address.line1, shipping.address.line2].filter(Boolean).join(", ")}
            <br />
            {shipping.address.city}, {shipping.address.state} {shipping.address.postal_code}
          </p>
          <p className="mt-2 text-xs text-ink-muted">
            Not right? Email <a className="underline" href={`mailto:${STORE.supportEmail}?subject=Fix my shipping address`}>{STORE.supportEmail}</a> right away and we&rsquo;ll fix it before it ships.
          </p>
        </div>
      )}
      {session?.amount_total != null && (
        <p className="mt-6 rounded-full bg-cotton px-5 py-2 text-sm">
          Order total: <strong className="font-medium">{formatMoney(session.amount_total)}</strong>
          {session.total_details?.amount_tax ? (
            <span className="text-charcoal/70"> (includes {formatMoney(session.total_details.amount_tax)} sales tax)</span>
          ) : null}
        </p>
      )}
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn-primary">Keep shopping</Link>
        <a href={`mailto:${STORE.supportEmail}`} className="btn-outline">Contact us</a>
      </div>
    </div>
  );
}
