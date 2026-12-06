import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPolicy, policies } from "@/data/policies";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getPolicy(params.slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/policies/${p.slug}` } } : {};
}

export default function PolicyPage({ params }: Props) {
  const policy = getPolicy(params.slug);
  if (!policy) notFound();
  return (
    <div className="container-page grid gap-12 py-14 lg:grid-cols-[14rem_1fr]">
      <nav aria-label="Policies" className="text-sm">
        <p className="eyebrow mb-4 text-ink-muted">Help</p>
        <ul className="space-y-2">
          {policies.map((p) => (
            <li key={p.slug}>
              <Link href={`/policies/${p.slug}`} className={p.slug === policy.slug ? "font-medium text-forest" : "text-ink-soft hover:text-forest"} aria-current={p.slug === policy.slug ? "page" : undefined}>
                {p.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className="text-ink-soft hover:text-forest">Contact us</Link>
          </li>
        </ul>
      </nav>
      <article className="max-w-2xl">
        <h1 className="font-serif text-4xl md:text-5xl">{policy.title}</h1>
        <p className="mt-4 text-lg text-ink-soft">{policy.summary}</p>
        <p className="mt-2 text-xs text-ink-muted">Last updated {policy.updated}</p>
        {policy.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="font-serif text-2xl">{s.heading}</h2>
            {s.body.map((para) => (
              <p key={para.slice(0, 40)} className="mt-3 leading-relaxed text-ink-soft">{para}</p>
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
