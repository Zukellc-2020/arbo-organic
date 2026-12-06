import type { Metadata } from "next";
import Link from "next/link";
import { STORE } from "@/lib/config";

export const metadata: Metadata = { title: "Contact us", description: `Email ${STORE.supportEmail}. A real person replies within ${STORE.replyBusinessDays} business day.` };

const TOPICS = [
  { subject: "Sizing question", hint: "Tell us the product, your height and your usual size." },
  { subject: "Size exchange", hint: "Your order number and the size you need. We'll send a prepaid label." },
  { subject: "Return", hint: "Your order number and which items." },
  { subject: "Where is my order?", hint: "Your order number." },
  { subject: "Fix my shipping address", hint: "Your order number and the correct address, as soon as possible." },
];

export default function ContactPage() {
  return (
    <div className="container-page max-w-3xl py-16">
      <p className="eyebrow text-forest-600">Contact</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Talk to a real person</h1>
      <p className="mt-4 text-lg text-ink-soft">
        Email <a className="text-forest underline underline-offset-2" href={`mailto:${STORE.supportEmail}`}>{STORE.supportEmail}</a>. A person, not a bot,
        replies within {STORE.replyBusinessDays} business day (Monday to Friday).
      </p>
      <h2 className="mt-12 font-serif text-2xl">Pick a topic to start your email</h2>
      <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
        {TOPICS.map((t) => (
          <li key={t.subject}>
            <a href={`mailto:${STORE.supportEmail}?subject=${encodeURIComponent(t.subject)}`} className="flex items-center justify-between gap-4 py-4 hover:text-forest">
              <span>
                <span className="block font-medium">{t.subject}</span>
                <span className="text-sm text-ink-muted">{t.hint}</span>
              </span>
              <span aria-hidden>→</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-ink-muted">
        See also our <Link href="/policies/shipping" className="underline">shipping</Link> and <Link href="/policies/returns" className="underline">returns</Link> policies.
      </p>
    </div>
  );
}
