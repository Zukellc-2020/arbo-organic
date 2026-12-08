import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { STORE } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mt-24 bg-forest text-cotton">
      <div className="container-page grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo className="text-cotton" />
          <p className="mt-5 max-w-sm font-serif text-xl leading-snug text-cotton/90">Good for you. Good for the earth.</p>
          <p className="mt-4 text-sm text-cotton/70">
            Questions? Email <a href={`mailto:${STORE.supportEmail}`} className="underline underline-offset-2">{STORE.supportEmail}</a> — a real person answers within one business day.
          </p>
        </div>
        <div>
          <h3 className="eyebrow text-sand">Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cotton/80">
            <li><Link href="/shop" className="hover:text-cotton">All products</Link></li>
            <li><Link href="/shop?category=tees" className="hover:text-cotton">T-shirts</Link></li>
            <li><Link href="/shop?category=hoodies" className="hover:text-cotton">Hoodies</Link></li>
            <li><Link href="/shop?category=body-care" className="hover:text-cotton">Body care (coming soon)</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="eyebrow text-sand">Help</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cotton/80">
            <li><Link href="/faq" className="hover:text-cotton">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-cotton">Contact us</Link></li>
            <li><Link href="/policies/shipping" className="hover:text-cotton">Shipping</Link></li>
            <li><Link href="/policies/returns" className="hover:text-cotton">Returns & exchanges</Link></li>
            <li><Link href="/policies/privacy" className="hover:text-cotton">Privacy policy</Link></li>
            <li><Link href="/policies/terms" className="hover:text-cotton">Terms of service</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cotton/15">
        <div className="container-page flex flex-col justify-between gap-2 py-6 text-xs text-cotton/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Arbo Organic · arboorganic.com</p>
          <p>Care for it. Wear it often.</p>
        </div>
      </div>
    </footer>
  );
}
