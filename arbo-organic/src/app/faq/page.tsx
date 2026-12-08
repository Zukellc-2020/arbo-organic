import type { Metadata } from "next";
import Link from "next/link";
import { FAQS, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "FAQ: shipping, returns, fabric & sizing",
  description: "Answers about Arbo Organic's 100% organic cotton clothing: free shipping over $50, free size exchanges, multi-pack discounts and care.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="container-page max-w-3xl py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />
      <p className="eyebrow text-forest-600">Help</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Frequently asked questions</h1>
      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {FAQS.map((f) => (
          <section key={f.q} className="py-6">
            <h2 className="font-serif text-xl">{f.q}</h2>
            <p className="mt-2 text-ink-soft">{f.a}</p>
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm text-ink-muted">
        Still have a question? <Link href="/contact" className="underline underline-offset-2 hover:text-forest">Contact us</Link>.
      </p>
    </div>
  );
}
