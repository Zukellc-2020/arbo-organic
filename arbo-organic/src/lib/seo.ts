/**
 * Search + AI-answer-engine helpers (Google, Bing/ChatGPT, Claude, Perplexity, Grok).
 *
 * Every fact here is built from STORE settings and the product catalogue, so the FAQ page,
 * the structured data and /llms.txt never disagree with what the site actually promises.
 * ⚠️ Don't add claims here you can't back with paperwork (organic certificates etc.).
 */
import { STORE } from "@/lib/config";
import { PACK_TIERS } from "@/lib/multipack";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://arboorganic.com").replace(/\/$/, "");

const usd = (cents: number) => `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
const tiers = (g: keyof typeof PACK_TIERS) => PACK_TIERS[g].map((t) => `${t.pct}% off ${t.min}+`).join(", ");

export const FAQS: { q: string; a: string }[] = [
  {
    q: "What are Arbo Organic clothes made of?",
    a: "Every Arbo Organic tee, long sleeve, sweatshirt and hoodie is 100% organic cotton. We don't sell polyester or other synthetic blends. Each piece has our leaf mark embroidered on the left sleeve.",
  },
  {
    q: "Is shipping free?",
    a: `Shipping is free on US orders over ${usd(STORE.freeShippingThreshold)}. Below that it's a flat ${usd(STORE.flatShipping)}. Orders leave us within ${STORE.shipBusinessDays[0]}–${STORE.shipBusinessDays[1]} business days and usually arrive ${STORE.deliveryBusinessDays[0]}–${STORE.deliveryBusinessDays[1]} business days after that.`,
  },
  {
    q: "Do you ship outside the United States?",
    a: "Not yet. We ship to US addresses only, so there are never customs or import duties to pay on delivery.",
  },
  {
    q: "What is your return and exchange policy?",
    a: `You have ${STORE.returnDays} days to return unworn items.${STORE.freeSizeExchanges ? " Size exchanges are free: we send a prepaid label for a different size." : ""} Refunds are issued within ${STORE.refundBusinessDays} business days of your return arriving.`,
  },
  {
    q: "Do you offer multi-pack or bundle discounts?",
    a: `Yes, mix and match any colours and sizes. Tees and long sleeves: ${tiers("tees")}. Hoodies and sweatshirts: ${tiers("hoodies")}. The discount is applied automatically in the cart.`,
  },
  {
    q: "How do I wash organic cotton so it lasts?",
    a: "Machine wash cold, inside out, with like colours. Line dry or tumble dry low, don't bleach, and don't iron over the embroidery.",
  },
  {
    q: "How do I contact Arbo Organic?",
    a: `Email ${STORE.supportEmail}. A real person replies within ${STORE.replyBusinessDays} business day.`,
  },
];

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: STORE.name,
        url: SITE_URL,
        logo: `${SITE_URL}/arbo-organic-logo-square.png`,
        slogan: STORE.mission,
        description: `${STORE.name} makes 100% organic cotton tees, long sleeves, sweatshirts and hoodies. ${STORE.mission}`,
        email: STORE.supportEmail,
        contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: STORE.supportEmail, areaServed: "US", availableLanguage: "en" },
        // Add your Instagram / TikTok / X / Pinterest profile URLs here once they exist.
        // AI engines use sameAs to confirm the brand is real.
        sameAs: [] as string[],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: STORE.name,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Shipping + returns for Google merchant listings (shows "Free shipping" / "30-day returns" in results). */
export function offerExtrasJsonLd() {
  return {
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: { "@type": "MonetaryAmount", value: (STORE.flatShipping / 100).toFixed(2), currency: "USD" },
      shippingDestination: { "@type": "DefinedRegion", addressCountry: "US" },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: { "@type": "QuantitativeValue", minValue: STORE.shipBusinessDays[0], maxValue: STORE.shipBusinessDays[1], unitCode: "DAY" },
        transitTime: { "@type": "QuantitativeValue", minValue: STORE.deliveryBusinessDays[0], maxValue: STORE.deliveryBusinessDays[1], unitCode: "DAY" },
      },
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "US",
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: STORE.returnDays,
      returnMethod: "https://schema.org/ReturnByMail",
      // TODO: add returnFees once you decide whether refunds pay for the return label.
    },
  };
}
