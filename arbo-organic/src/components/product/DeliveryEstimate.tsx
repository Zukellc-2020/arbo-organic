"use client";

import { useEffect, useState } from "react";
import { STORE } from "@/lib/config";

/** Adds business days (skips Sat/Sun). Holidays aren't modelled, so the range errs a day early around them. */
function addBusinessDays(from: Date, days: number) {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  return d;
}

const fmt = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

/** "Arrives Tue, Dec 9 – Fri, Dec 12": answers the "when will it actually come?" complaint up front. */
export function DeliveryEstimate() {
  // Computed after mount so the server-rendered page never shows a stale date.
  const [range, setRange] = useState<string | null>(null);
  useEffect(() => {
    const now = new Date();
    const [min, max] = STORE.deliveryBusinessDays;
    setRange(`${fmt(addBusinessDays(now, min))} – ${fmt(addBusinessDays(now, max))}`);
  }, []);
  if (!range) return null;
  return (
    <p className="flex items-center gap-2 text-sm">
      <svg viewBox="0 0 24 24" className="h-4 w-4 text-forest" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
        <circle cx="7" cy="17.5" r="1.5" />
        <circle cx="17" cy="17.5" r="1.5" />
      </svg>
      <span>
        Order today, arrives <strong className="font-medium">{range}</strong> (US only, no customs fees)
      </span>
    </p>
  );
}
