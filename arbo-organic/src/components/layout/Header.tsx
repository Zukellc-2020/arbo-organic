"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Logo } from "@/components/brand/Logo";
import { STORE } from "@/lib/config";
import { formatMoney } from "@/lib/money";

const NAV = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?category=tees", label: "T-shirts" },
  { href: "/shop?category=hoodies", label: "Hoodies" },
  { href: "/shop?category=body-care", label: "Body care" },
  { href: "/#story", label: "Our story" },
];

export function Header() {
  const { itemCount, openCart, hydrated } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-forest px-4 py-2 text-center text-xs tracking-wide text-cotton">
        Any 3 tees save 15% · 5+ save 20% · Free shipping over {formatMoney(STORE.freeShippingThreshold)}<span className="hidden sm:inline"> · Free size exchanges</span>
      </div>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <button className="-ml-2 rounded-full p-2 md:hidden" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label="Menu">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          <Link href="/" className="text-forest" aria-label="Arbo Organic home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="text-ink-soft transition-colors hover:text-forest">
                {n.label}
              </Link>
            ))}
          </nav>

          <button onClick={openCart} className="relative -mr-2 rounded-full p-2 text-forest hover:bg-cotton" aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
              <path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {hydrated && itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1 text-[0.65rem] font-medium text-cotton">
                {itemCount}
              </span>
            )}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="border-t border-ink/10 bg-cream md:hidden" aria-label="Mobile">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="block border-b border-ink/5 px-6 py-4 text-base">
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
