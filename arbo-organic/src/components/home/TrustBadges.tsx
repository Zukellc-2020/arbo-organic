/**
 * ⚠️ Every badge here is a public claim. Keep only what you can document.
 *  - Don't add "GOTS certified" until you have the supplier's GOTS certificate (your supplier sheet shows none verified yet).
 *  - Don't add "Cruelty-free", "Carbon neutral", etc. without third-party proof.
 */
const BADGES = [
  {
    title: "100% GOTS-certified organic cotton",
    body: "Every tee and hoodie is 100% organic cotton, GOTS- and OEKO-TEX-certified at the mill. No polyester, no synthetic blends.",
    icon: <path d="M12 21c0-6 0-10 7-15-1 8-3 12-7 15Zm0 0C12 15 9 11 4 9c0 6 3 10 8 12Z" />,
  },
  {
    title: "Limited stock",
    body: "We make just 20–25 pieces per colour. When a colour sells out, it may not come back.",
    icon: <path d="M5 10h14v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-9Zm2-5h10l2 5H5l2-5Z" />,
  },
  {
    title: "Embroidered, not printed",
    body: "Our leaf mark is stitched on the left sleeve, so it won't crack, peel or fade in the wash.",
    icon: <path d="M4 20 20 4M14 4h6v6M7 13l4 4" />,
  },
  {
    title: "Free exchanges, fast refunds",
    body: "Wrong size? We send a prepaid label. Returns are refunded within 5 business days of reaching us.",
    icon: <path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" />,
  },
];

export function TrustBadges({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-label="Our standards" className={compact ? "" : "border-y border-ink/10 bg-cream"}>
      <ul className={`container-page grid gap-8 ${compact ? "grid-cols-2" : "py-12 sm:grid-cols-2 lg:grid-cols-4"}`}>
        {BADGES.map((b) => (
          <li key={b.title} className="flex gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-cotton">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                {b.icon}
              </svg>
            </span>
            <div>
              <h3 className="font-medium">{b.title}</h3>
              {!compact && <p className="mt-1 text-sm leading-relaxed text-ink-soft">{b.body}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
