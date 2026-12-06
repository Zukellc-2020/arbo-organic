import { STORE } from "@/lib/config";
import { formatMoney } from "@/lib/money";

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(0, STORE.freeShippingThreshold - subtotal);
  const pct = Math.min(100, Math.round((subtotal / STORE.freeShippingThreshold) * 100));
  return (
    <div>
      <p className="text-sm text-ink-soft" aria-live="polite">
        {remaining > 0 ? (
          <>
            You&rsquo;re <strong className="font-semibold text-forest">{formatMoney(remaining)}</strong> away from free shipping
          </>
        ) : (
          <strong className="font-semibold text-forest">You&rsquo;ve unlocked free shipping 🌿</strong>
        )}
      </p>
      <div
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cotton-dark"
        role="progressbar"
        aria-label="Progress to free shipping"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div className="h-full rounded-full bg-forest transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
