import type { Product } from "@/data/products";

/** Small colour dots for product cards. */
export function Swatches({ product, max = 6 }: { product: Product; max?: number }) {
  if (!product.swatches) return null;
  const entries = Object.entries(product.swatches);
  return (
    <ul className="flex items-center gap-1.5" aria-label={`${entries.length} colours: ${entries.map(([n]) => n).join(", ")}`}>
      {entries.slice(0, max).map(([name, hex]) => (
        <li key={name} title={name} className="h-3.5 w-3.5 rounded-full ring-1 ring-ink/20" style={{ backgroundColor: hex }} />
      ))}
      {entries.length > max && <li className="text-xs text-ink-muted">+{entries.length - max}</li>}
    </ul>
  );
}
