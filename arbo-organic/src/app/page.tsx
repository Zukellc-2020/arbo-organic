import Link from "next/link";
import { products } from "@/data/products";
import { Hero } from "@/components/home/Hero";
import { TrustBadges } from "@/components/home/TrustBadges";
import { Story } from "@/components/home/Story";
import { Newsletter } from "@/components/home/Newsletter";
import { ProductCard } from "@/components/product/ProductCard";

export default function HomePage() {
  const featured = products.filter((p) => p.featured);
  return (
    <>
      <Hero />
      <TrustBadges />

      <section className="container-page py-20 md:py-24" aria-labelledby="featured-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-forest-600">The collection</p>
            <h2 id="featured-heading" className="mt-3 font-serif text-4xl md:text-5xl">Limited-stock essentials</h2>
          </div>
          <Link href="/shop" className="text-sm font-medium text-forest underline underline-offset-4">
            Shop all →
          </Link>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <Story />
      <Newsletter />
    </>
  );
}
