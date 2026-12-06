/**
 * Store policies. Written around the promises shown on the site (see src/lib/config.ts).
 *
 * ⚠️ Before launch:
 *  - Replace every [BRACKETED] placeholder with your real business details.
 *  - Have a lawyer review the Privacy Policy and Terms. These are a plain-English starting point, not legal advice.
 *  - If you add analytics, ad pixels or an email platform, update the Privacy Policy's "Who we share it with".
 */
import { STORE } from "@/lib/config";

export interface Policy {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}

const email = STORE.supportEmail;
const ship = `$${(STORE.flatShipping / 100).toFixed(2)}`;
const free = `$${STORE.freeShippingThreshold / 100}`;

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "Shipping Policy",
    summary: `Free US shipping over ${free}. Orders leave us in 1–2 business days.`,
    updated: "December 6, 2026",
    sections: [
      {
        heading: "Where we ship",
        body: [
          "We ship to addresses in the United States, including APO/FPO/DPO addresses. Because every order ships within the US, there are no customs or import fees.",
        ],
      },
      {
        heading: "Cost",
        body: [
          `Shipping is free on orders of ${free} or more after any multi-pack discount. Orders under ${free} pay a flat ${ship}. You see the exact shipping cost in your cart before you check out, and we never add shipping protection or other fees.`,
        ],
      },
      {
        heading: "When it ships and arrives",
        body: [
          `Orders leave us within ${STORE.shipBusinessDays[0]}–${STORE.shipBusinessDays[1]} business days (Monday to Friday, excluding US holidays). Most orders arrive ${STORE.deliveryBusinessDays[0]}–${STORE.deliveryBusinessDays[1]} business days after you order. Each product page shows an estimated delivery date.`,
          "You get an email with tracking as soon as your order ships.",
        ],
      },
      {
        heading: "Wrong address or a problem with delivery",
        body: [
          `Your order confirmation page and email show the shipping address. If it's wrong, email ${email} right away and we'll fix it before it ships.`,
          `If tracking shows delivered but you can't find your parcel, or it arrives damaged, email us within 14 days. We'll work with the carrier and, if it can't be found, send a replacement or a refund.`,
        ],
      },
    ],
  },
  {
    slug: "returns",
    title: "Returns & Exchanges",
    summary: `Free size exchanges. ${STORE.returnDays}-day returns. Refunds within ${STORE.refundBusinessDays} business days.`,
    updated: "December 6, 2026",
    sections: [
      {
        heading: "Free size exchanges",
        body: [
          `If something doesn't fit, email ${email} with your order number and the size you need. We send a prepaid return label and ship the new size as soon as it's in stock. Size exchanges cost you nothing.`,
        ],
      },
      {
        heading: `${STORE.returnDays}-day returns`,
        body: [
          `You can return unworn, unwashed items with tags within ${STORE.returnDays} days of delivery for a refund to your original payment method. Email ${email} to start a return and we'll reply within ${STORE.replyBusinessDays} business day with instructions.`,
          `Return shipping for a refund (not an exchange) costs a flat [RETURN LABEL FEE, e.g. $5.95], taken from your refund. Faulty or wrong items are always free to return.`,
          "Nothing on our site is final sale. Multi-pack items can be returned individually; we refund the multi-pack price you paid for each item.",
        ],
      },
      {
        heading: "When you get your money back",
        body: [
          `We issue your refund within ${STORE.refundBusinessDays} business days of your return reaching us, and email you when it's sent. Your bank may take a few more days to show it.`,
        ],
      },
      {
        heading: "Faulty items",
        body: [
          "If anything arrives faulty or develops a defect from normal wear (a seam or the embroidery coming loose, for example), email us a photo within 90 days of delivery. We'll replace it or refund it, including shipping.",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "What we collect, why, and how to have it deleted.",
    updated: "December 6, 2026",
    sections: [
      {
        heading: "Who we are",
        body: [
          `Arbo Organic is operated by [LEGAL BUSINESS NAME], [BUSINESS ADDRESS]. Contact us about privacy at ${email}.`,
        ],
      },
      {
        heading: "What we collect",
        body: [
          "When you order: your name, email, shipping address and order details. Payment is handled by Stripe; we never see or store your full card number.",
          "When you join our list or ask for a restock alert: your email address and which product you asked about.",
          "Your cart is saved in your own browser (local storage) so it's still there when you come back. It isn't sent to us until you check out.",
          "We don't use advertising trackers or sell your data. [UPDATE THIS LINE IF YOU ADD ANALYTICS OR AD PIXELS.]",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          "To process and ship your order, send order and shipping emails, handle returns, answer your questions, and, only if you sign up, send our newsletter or a restock alert.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "Only the services needed to run the store: Stripe (payments), our shipping carrier (your address and parcel), our website host, and our email provider [NAME YOUR EMAIL PROVIDER, e.g. Klaviyo]. Each may only use your data to provide its service to us.",
        ],
      },
      {
        heading: "Your choices and rights",
        body: [
          "Every marketing email has a one-click unsubscribe link, and we stop right away.",
          `You can ask us to show you, correct or delete the personal data we hold about you by emailing ${email}. We respond within 30 days. California residents have these rights under the CCPA, and we extend them to everyone.`,
          "We keep order records as long as tax law requires (usually 7 years) and delete newsletter data when you unsubscribe and ask us to.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    summary: "The rules for buying from arboorganic.com.",
    updated: "December 6, 2026",
    sections: [
      {
        heading: "About these terms",
        body: [
          "By buying from arboorganic.com you agree to these terms, our Shipping Policy, our Returns & Exchanges policy and our Privacy Policy.",
        ],
      },
      {
        heading: "Orders and prices",
        body: [
          "All prices are in US dollars. Multi-pack discounts are applied automatically and shown in your cart before checkout. Sales tax is calculated at checkout where it applies.",
          "Stock is limited. If an item sells out after you order, we'll tell you right away and refund it in full. We may cancel an order with an obvious pricing error and will refund it in full.",
        ],
      },
      {
        heading: "Product information",
        body: [
          "We describe our products accurately, including full fibre content and the certifications our fabric supplier holds. Colours can look slightly different on different screens.",
        ],
      },
      {
        heading: "Our responsibility",
        body: [
          "To the extent the law allows, our liability for any order is limited to the amount you paid for it. Nothing in these terms limits rights you have under consumer protection law.",
        ],
      },
      {
        heading: "Governing law",
        body: ["These terms are governed by the laws of the State of [YOUR STATE], USA."],
      },
      {
        heading: "Contact",
        body: [`[LEGAL BUSINESS NAME], [BUSINESS ADDRESS]. Email: ${email}.`],
      },
    ],
  },
];

export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug);
