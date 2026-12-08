import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORY_LABELS, getPriceRange, isApparel, getProductBySlug, isPurchasable, products } from "@/data/products";
import { absolutePhotoUrl, getProductPhoto } from "@/data/productImages";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ProductCard } from "@/components/product/ProductCard";
import { STORE } from "@/lib/config";
import { SITE_URL, offerExtrasJsonLd } from "@/lib/seo";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: isApparel(product) ? `${product.name}: Organic Cotton ${CATEGORY_LABELS[product.category].replace(/s$/, "")}` : product.name,
    description: `${product.tagline} ${product.description.slice(0, 120)}…`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      images: [
        getProductPhoto(product)
          ? { url: getProductPhoto(product)!.front, alt: product.name }
          : { url: `/api/product-image/${product.slug}`, width: 1200, height: 1200, alt: product.name },
      ],
    },
  };
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id && isPurchasable(p)).slice(0, 3);
  const { min, max } = getPriceRange(product);

  // Structured data so Google can show price and availability in search results.
  // Add aggregateRating ONLY once you have genuine reviews.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${STORE.name} ${product.name}`,
    description: product.description,
    brand: { "@type": "Brand", name: STORE.name },
    ...(getProductPhoto(product) ? { image: absolutePhotoUrl(getProductPhoto(product)!.front, process.env.NEXT_PUBLIC_SITE_URL ?? "https://arboorganic.com") } : {}),
    url: `${SITE_URL}/products/${product.slug}`,
    sku: product.variants[0].sku,
    ...(product.ingredients[0]?.organic ? { material: product.ingredients[0].name } : {}),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: (min / 100).toFixed(2),
      highPrice: (max / 100).toFixed(2),
      offerCount: product.variants.length,
      availability: isPurchasable(product) && product.variants.some((v) => v.inStock) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/products/${product.slug}`,
      ...offerExtrasJsonLd(),
    },
  };

  return (
    <div className="container-page py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-muted">
        <Link href="/shop" className="hover:text-forest">Shop</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-forest">{CATEGORY_LABELS[product.category]}</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <ProductPurchase product={product} />
      <ProductTabs product={product} />

      <section className="mt-16 border-t border-ink/10 pt-16" aria-labelledby="related-heading">
        <h2 id="related-heading" className="font-serif text-3xl">You may also like</h2>
        <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
