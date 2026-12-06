import Link from "next/link";
import { getProductById } from "@/data/products";
import { ProductVisual } from "@/components/product/ProductVisual";
import { STORE } from "@/lib/config";

export function Hero() {
  const hoodie = getProductById("prod_boxy_hoodie")!;
  const heavy = getProductById("prod_heavyweight_tee")!;
  const tee = getProductById("prod_everyday_tee")!;
  return (
    <section className="relative overflow-hidden bg-cotton">
      <div className="container-page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow text-forest-600">{STORE.tagline}</p>
          <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.05] tracking-tight text-forest sm:text-6xl lg:text-[4.25rem]">
            What touches your skin every day should be as good for you as it is for the earth.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
            Organic cotton tees and hoodies, finished with our leaf mark embroidered on the sleeve. Limited stock: 20–25 per colour.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">Shop the collection</Link>
            <Link href="/#story" className="btn-outline">Our story</Link>
          </div>
          <p className="mt-6 text-sm text-ink-muted">Mix any 3 tees, save 15% · Free shipping over $50 · Free size exchanges</p>
        </div>

        <div className="relative mx-auto grid w-full max-w-lg grid-cols-2 gap-4" aria-hidden>
          <Link href={`/products/${hoodie.slug}`} className="col-span-2 overflow-hidden rounded-2xl" tabIndex={-1}>
            <ProductVisual product={hoodie} color="Misty" />
          </Link>
          <Link href={`/products/${heavy.slug}`} className="overflow-hidden rounded-2xl" tabIndex={-1}>
            <ProductVisual product={heavy} color="Desert Dust" />
          </Link>
          <Link href={`/products/${tee.slug}`} className="overflow-hidden rounded-2xl" tabIndex={-1}>
            <ProductVisual product={tee} color="Black" />
          </Link>
        </div>
      </div>
    </section>
  );
}
