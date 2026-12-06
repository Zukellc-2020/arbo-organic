"use client";

import { useState, type FormEvent } from "react";
import type { Product } from "@/data/products";

/** "Email me when it's in" for coming-soon products. Builds a launch list per product before stock arrives. */
export function NotifyMe({ product }: { product: Product }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, productId: product.id, source: "restock" }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error);
      setState("done");
      setMsg(`You're on the list. We'll email you once when ${product.name} is in stock, and that's it.`);
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-6 rounded-xl border border-ink/10 bg-cotton/60 p-4" noValidate>
      <p className="font-medium">Coming soon. Get first access.</p>
      <p className="mt-1 text-sm text-ink-soft">One email when it&rsquo;s in stock. No app, no phone number, no other emails.</p>
      {state === "done" ? (
        <p role="status" className="mt-3 text-sm text-forest">{msg}</p>
      ) : (
        <>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <label htmlFor={`notify-${product.id}`} className="sr-only">Email address</label>
            <input
              id={`notify-${product.id}`}
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 flex-1 rounded-full border border-ink/20 bg-cream px-5 outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
            <button type="submit" className="btn-primary" disabled={state === "loading"}>
              {state === "loading" ? "Saving…" : "Notify me"}
            </button>
          </div>
          {state === "error" && <p role="alert" className="mt-2 text-sm text-red-700">{msg}</p>}
        </>
      )}
    </form>
  );
}
