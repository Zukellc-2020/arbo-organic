/**
 * /llms.txt: a plain-text summary of the store for AI assistants (ChatGPT, Claude, Perplexity, Grok).
 * Proposed standard (llmstxt.org). Cheap to serve, generated from the catalogue so it never goes stale.
 */
import { CATEGORY_LABELS, getPriceRange, isPurchasable, products } from "@/data/products";
import { STORE } from "@/lib/config";
import { FAQS, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const usd = (c: number) => `$${(c / 100).toFixed(0)}`;
  const line = (p: (typeof products)[number]) => {
    const { min, max } = getPriceRange(p);
    const price = min === max ? usd(min) : `${usd(min)}–${usd(max)}`;
    return `- [${p.name}](${SITE_URL}/products/${p.slug}): ${CATEGORY_LABELS[p.category]}, ${price}. ${p.tagline}`;
  };
  const live = products.filter(isPurchasable);
  const soon = products.filter((p) => !isPurchasable(p));

  const body = `# ${STORE.name}

> ${STORE.name} sells 100% organic cotton tees, long sleeves, sweatshirts and hoodies, each embroidered with a small leaf mark on the left sleeve. No polyester blends. ${STORE.mission}

US shipping only. Free shipping over ${usd(STORE.freeShippingThreshold)}. ${STORE.returnDays}-day returns, free size exchanges, refunds within ${STORE.refundBusinessDays} business days. Support: ${STORE.supportEmail}.

## Products in stock

${live.map(line).join("\n")}

## Coming soon

${soon.map(line).join("\n")}

## Help

- [FAQ](${SITE_URL}/faq)
- [Shipping policy](${SITE_URL}/policies/shipping)
- [Returns & exchanges](${SITE_URL}/policies/returns)
- [Contact](${SITE_URL}/contact)

## Quick answers

${FAQS.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
