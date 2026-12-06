/** Store-wide settings. Shared by the cart UI and the checkout API so they never disagree. */
export const STORE = {
  name: "Arbo Organic",
  tagline: "Good for skin & earth",
  mission: "What touches your skin every day should be as good for you as it is for the earth.",
  currency: "usd",
  freeShippingThreshold: 5000, // $50.00 (competitors: $100–$200)
  flatShipping: 595, // $5.95
  returnDays: 30,
  maxQtyPerLine: 20,
  supportEmail: "hello@arboorganic.com",

  // Promises shown on the site, each answering a top competitor complaint.
  // ⚠️ Only keep these if you will honour them every time.
  refundBusinessDays: 5, // refund issued within N business days of the return arriving
  freeSizeExchanges: true, // prepaid label for a different size
  replyBusinessDays: 1, // a real person answers email within N business day(s)
  shipBusinessDays: [1, 2] as const, // order leaves us within 1–2 business days
  deliveryBusinessDays: [3, 6] as const, // door-to-door estimate (matches the Stripe shipping rate)
  usOnly: true, // US addresses only → no customs or import duties
} as const;
