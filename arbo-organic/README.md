# Arbo Organic: storefront

Next.js 14 (App Router) + TypeScript + Tailwind + Stripe Checkout.

## Run it

```bash
npm install
cp .env.example .env.local      # add your Stripe TEST secret key (sk_test_...)
npm run dev                     # http://localhost:3000
```

Test card at Stripe Checkout: `4242 4242 4242 4242`, any future date, any CVC.

## What's for sale

**Policy: 100% organic cotton only, with no polyester blends.** The Slammer 2.0 hoodie (80/20) was removed for that reason.

Live stock is the three garments from the production cost sheet with the Arbo Organic leaf
embroidered at the bottom of the **left sleeve**. The Boden-embroidered pieces are sold and excluded.

| Product (supplier ref) | Colours in stock | Units | Cost/pc | Retail | Markup |
|---|---|---|---|---|---|
| The Everyday Tee (Creator 180 GSM) | Natural Raw, Black, French Navy, Blue Soul, Red Brown | 5 × 20 | $18.31 | **$48** | 2.6× |
| The Heavyweight Tee (240 GSM) | Desert Dust, Black, Faded Olive, Glazed Green, Kaffa Coffee | 5 × 20 | $23.39 | **$58** | 2.5× |
| The Boxy Hoodie (Cooper Dry) | Desert Dust, Misty | 2 × 25 | $50.78–$54.63 | **$125** | 2.3–2.5× |

**Multi-packs (mix and match, automatic in the cart and Stripe checkout):** tees 3+ save 15% and 5+ save 20%; hoodies 2+ save 10% and 3+ save 15%. Change the tiers in `src/lib/multipack.ts`. The profit per order at each tier is in the "Multi-packs" tab of the inventory spreadsheet.

The suppliers are wholesale and publish no MSRP, so retail is set from cost. Change any price in
`src/data/products.ts` (`apparelVariants(..., 4800)` = $48.00).
Unit costs are intentionally **not** in the code, because that file ships to the browser.

Body care and socks show as **Coming soon**. They're visible but can't be bought, and checkout rejects them.

**Inventory** is per colour (`inventory` in products.ts), and checkout refuses more than are left.
It's static for now: after sales, lower the numbers, or add a database/Stripe webhook to decrement automatically.
**Sizes** are placeholder S–XXL. Send the size breakdown to set per-size stock.

## Architecture

```
src/
├─ data/products.ts        6 products, variants, ingredients and helpers (edit prices here)
├─ data/rituals.ts         optional bundle discounts (off for now; e.g. add a tee + hoodie set)
├─ lib/config.ts           free-shipping threshold, flat rate, return window
├─ context/CartContext.tsx cart state, localStorage persistence, cross-tab sync
├─ components/
│  ├─ cart/                CartDrawer, FreeShippingBar, QuantityStepper
│  ├─ product/             ProductCard, ProductPurchase (variant selector), ProductTabs, GarmentVisual
│  ├─ home/                Hero, TrustBadges, Story, Newsletter
│  ├─ brand/               Logo + leaf mark traced from the official logo file
│  └─ layout/              Header, Footer
└─ app/
   ├─ page.tsx · shop/ · products/[slug]/
   ├─ api/checkout         builds the Stripe session; prices are looked up server-side
   ├─ api/newsletter       validates email (connect Klaviyo or Mailchimp here)
   └─ success/ · cancel/
```

**Security note:** the browser only ever sends product IDs and quantities. Prices, bundle
discounts and shipping are recomputed on the server, so a shopper can't change what they pay.

## Before launch: checklist

- [ ] **Fibre content.** Confirm the tees are 100% organic cotton and add the hoodies' exact blend
      from the spec sheets (search `TODO` in products.ts). Add "GOTS certified" only with the certificate.
- [ ] **Trust badges** (`components/home/TrustBadges.tsx`): keep only the claims you can document.
- [ ] **Photos.** Swap the drawn garments (`GarmentVisual`) for real flat-lay or on-model photos (`next/image`, square crop).
- [ ] **Reviews.** Add a real review app (Judge.me, Okendo, Yotpo) after your first orders.
      Never seed reviews you didn't receive. The FTC fines fake reviews.
- [ ] **Policies.** Add privacy, terms, shipping and returns pages (Stripe and Google Merchant Center check for these).
- [ ] **Fulfillment.** Add a Stripe webhook (`checkout.session.completed`) to send orders to your 3PL or inbox.
- [ ] **Tax.** In Stripe: Tax > Settings (head office address, preset tax code for clothing, default behavior "exclusive"), then Tax > Locations (add each state you're registered in). Then set `STRIPE_TAX_ENABLED=true` in Vercel and redeploy. Prices are tax-exclusive: tax is added at checkout.
- [ ] **Payments.** Turn on Apple Pay, Google Pay and Link in the Stripe dashboard.
- [ ] **Domain.** Deploy to Vercel, point arboorganic.com (GoDaddy DNS) at it, and set `NEXT_PUBLIC_SITE_URL`.


## Going live (about 30 minutes, together)

1. **Code → GitHub.** Create an empty private repo named `arbo-organic` on GitHub. Claude can push this project to it once the repo exists and is shared with the session.
2. **Vercel.** Sign up at vercel.com with GitHub → *Add New Project* → import `arbo-organic`. Framework: Next.js (auto-detected).
3. **Environment variables** (Vercel → Project → Settings → Environment Variables), entered by you:
   - `STRIPE_SECRET_KEY` = your `sk_test_...` key (switch to `sk_live_...` only after a test order works)
   - `NEXT_PUBLIC_SITE_URL` = `https://arboorganic.com`
4. **Domain.** Vercel → Project → Settings → Domains → add `arboorganic.com` and `www.arboorganic.com`. Vercel shows the exact DNS records to add. They're usually an **A** record for `@` and a **CNAME** for `www`; use the values Vercel shows.
5. **GoDaddy DNS.** GoDaddy → My Products → arboorganic.com → DNS → add or replace those two records (remove any GoDaddy "parked" A record for `@`). Changes usually work within an hour.
6. **Test order.** Buy something with Stripe's test card `4242 4242 4242 4242`, check the success page and the Stripe dashboard, then switch to live keys.
7. **After launch:** submit `https://arboorganic.com/sitemap.xml` in Google Search Console, and `/feeds/google.xml` in Google Merchant Center once real photos replace the drawn images.

## What's on the site

- Shop, product pages, cart drawer, Stripe checkout, success/cancel pages
- Multi-pack pricing (`src/lib/multipack.ts`), limited stock per colour, free-shipping bar
- 3 products in stock, 11 apparel products "coming soon" with restock sign-up, body care "coming soon"
- Policies: `/policies/shipping`, `/policies/returns`, `/policies/privacy`, `/policies/terms`, plus `/contact`
  → replace every `[BRACKETED]` placeholder in `src/data/policies.ts`, and have a lawyer review privacy and terms
- SEO: `/sitemap.xml`, `/robots.txt`, product structured data, share images (`/api/product-image/<slug>?color=…`)
- Google Shopping feed: `/feeds/google.xml`
- Newsletter and restock sign-ups post to `/api/newsletter`; connect this to your email platform (it only logs today)
