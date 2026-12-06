import { products, isApparel, isPurchasable, getStock } from "@/data/products";
import { STORE } from "@/lib/config";

/**
 * Google Merchant Center product feed (RSS 2.0, one item per colour/size variant).
 * Submit https://arboorganic.com/feeds/google.xml in Merchant Center → Products → Feeds.
 *
 * ⚠️ Google requires product images that show the real item. The image_link below points to the
 * drawn garment from /api/product-image; replace it with real photos before submitting, or
 * listings may be disapproved.
 */
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arboorganic.com";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (c: number) => `${(c / 100).toFixed(2)} USD`;

export function GET() {
  const items = products
    .filter((p) => isPurchasable(p) && isApparel(p))
    .flatMap((p) =>
      p.variants.map((v) => {
        const color = v.options.Color ?? "";
        const size = v.options.Size ?? "";
        const inStock = v.inStock && getStock(p, v) > 0;
        const women = p.concerns.includes("Women's fit");
        const productType = p.category === "hoodies" || p.category === "sweatshirts" ? "Apparel > Sweatshirts & Hoodies" : "Apparel > Shirts & Tops > T-Shirts";
        return `    <item>
      <g:id>${esc(v.sku)}</g:id>
      <g:item_group_id>${esc(p.id)}</g:item_group_id>
      <g:title>${esc(`${STORE.name} ${p.name} – 100% Organic Cotton – ${color} – ${size}`)}</g:title>
      <g:description>${esc(p.description)}</g:description>
      <g:link>${base}/products/${p.slug}</g:link>
      <g:image_link>${base}/api/product-image/${p.slug}?color=${encodeURIComponent(color)}</g:image_link>
      <g:availability>${inStock ? "in_stock" : "out_of_stock"}</g:availability>
      <g:price>${money(v.price)}</g:price>
      <g:brand>${esc(STORE.name)}</g:brand>
      <g:condition>new</g:condition>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>${p.category === "hoodies" || p.category === "sweatshirts" ? "5388" : "212"}</g:google_product_category>
      <g:product_type>${esc(productType)}</g:product_type>
      <g:color>${esc(color)}</g:color>
      <g:size>${esc(size)}</g:size>
      <g:size_system>US</g:size_system>
      <g:gender>${women ? "female" : "unisex"}</g:gender>
      <g:age_group>adult</g:age_group>
      <g:material>Organic cotton</g:material>
      <g:shipping>
        <g:country>US</g:country>
        <g:price>${v.price >= STORE.freeShippingThreshold ? "0.00 USD" : money(STORE.flatShipping)}</g:price>
      </g:shipping>
    </item>`;
      }),
    );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${esc(STORE.name)}</title>
    <link>${base}</link>
    <description>${esc(STORE.mission)}</description>
${items.join("\n")}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
