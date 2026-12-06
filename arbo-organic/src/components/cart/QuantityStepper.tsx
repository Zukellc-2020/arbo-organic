"use client";

import { STORE } from "@/lib/config";

export function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
  max = STORE.maxQtyPerLine,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
  max?: number;
  size?: "sm" | "md";
}) {
  const limit = Math.min(max, STORE.maxQtyPerLine);
  const btn = size === "sm" ? "h-8 w-8" : "h-11 w-11";
  return (
    <div className="inline-flex items-center rounded-full border border-ink/20 bg-white/60">
      <button type="button" className={`${btn} rounded-full text-lg leading-none hover:bg-cotton disabled:opacity-30`} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Decrease quantity of ${label}`}>
        −
      </button>
      <span className="min-w-[2ch] text-center text-sm tabular-nums" aria-live="polite" aria-label={`Quantity ${value}`}>
        {value}
      </span>
      <button type="button" className={`${btn} rounded-full text-lg leading-none hover:bg-cotton disabled:opacity-30`} onClick={() => onChange(value + 1)} disabled={value >= limit} aria-label={`Increase quantity of ${label}`}>
        +
      </button>
    </div>
  );
}
