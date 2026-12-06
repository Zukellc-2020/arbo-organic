import Link from "next/link";
import { LeafMark } from "@/components/brand/Logo";
import { STORE } from "@/lib/config";
import { formatMoney } from "@/lib/money";

const PILLARS = [
  { n: "01", title: "Every fibre, named", body: "Each product lists exactly what it's made of, including the embroidery thread. If something isn't organic, we say so." },
  { n: "02", title: "Limited stock, by design", body: "We make 20–25 pieces per colour, not thousands. Less overstock, less waste, and pieces you won't see on everyone." },
  { n: "03", title: "Care for it. Wear it often.", body: "Heavyweight fabrics, stitched (not printed) branding and simple care instructions, so it lasts for years, not a season." },
];

const FAQ = [
  { q: "Is everything 100% organic?", a: "Every garment is 100% organic cotton: no polyester or synthetic blends. The only non-organic part is the embroidery thread for our sleeve logo, and we list that too." },
  { q: "How do the sizes fit?", a: "Everything is unisex. The Everyday Tee is a medium fit, the Heavyweight Tee is relaxed, and the Boxy Hoodie is oversized. Each product page says how it fits. Each product page has fit notes." },
  { q: "Will my colour come back?", a: "Maybe not. Stock is limited to 20–25 pieces per colour. Join the list to hear about restocks first." },
  { q: "What if it doesn't fit?", a: `Size exchanges are free: email us and we send a prepaid label. You can also return unworn items within ${STORE.returnDays} days, and your refund is issued within ${STORE.refundBusinessDays} business days of the return reaching us.` },
  { q: "How do multi-packs work?", a: "Mix any colours, sizes and styles. 3 or more tees save 15% and 5 or more save 20%. 2 or more hoodies save 10% and 3 or more save 15%. The discount is applied automatically in your cart, on every item in the pack." },
  { q: "Can I talk to a real person?", a: `Yes. Email ${STORE.supportEmail} and a person (not a bot) replies within ${STORE.replyBusinessDays} business day.` },
  { q: "Are there any extra fees at checkout?", a: "No. You see the shipping cost before checkout, we never add shipping protection or other add-ons, and nothing is final sale. We ship to US addresses only, so there are no customs fees. Sales tax is calculated at checkout where it applies." },
  { q: "How much is shipping?", a: `Free on US orders over ${formatMoney(STORE.freeShippingThreshold)}, otherwise ${formatMoney(STORE.flatShipping)} flat. Orders ship in 1–2 business days. The cost is shown before you check out.` },
  { q: "When is the body care coming?", a: "Our bar soap, body wash, lotion, deodorant and lip balm are in development. Join the list and you'll be the first to know." },
];

export function Story() {
  return (
    <>
      <section id="story" className="scroll-mt-24 bg-forest text-cotton">
        <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <LeafMark className="h-12 w-12 text-sand" />
            <h2 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">Good for you. Good for the earth.</h2>
            <p className="mt-6 max-w-md leading-relaxed text-cotton/80">
              Arbo Organic started with one question: why should the things we wear every day be the hardest to trust? So we keep the runs small, the
              materials honest and the branding stitched to last.
            </p>
            <Link href="/shop" className="btn-light mt-8">Shop the line</Link>
          </div>
          <ol className="grid gap-10">
            {PILLARS.map((p) => (
              <li key={p.n} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-cotton/15 pt-8">
                <span className="font-serif text-2xl text-sand">{p.n}</span>
                <div>
                  <h3 className="font-serif text-2xl">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-cotton/75">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="container-page scroll-mt-24 py-20">
        <h2 className="font-serif text-4xl">Straight answers</h2>
        <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg">
                {f.q}
                <span className="text-2xl leading-none text-forest transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
