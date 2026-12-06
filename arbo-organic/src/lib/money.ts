const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Format an integer amount of cents, e.g. 1250 -> "$12.50". Whole dollars drop the ".00". */
export function formatMoney(cents: number) {
  const s = formatter.format(cents / 100);
  return s.endsWith(".00") ? s.slice(0, -3) : s;
}
