"use client";

import { useState, type FormEvent } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error);
      setStatus("done");
      setMessage("You're on the list. Watch your inbox for 10% off your first order.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section className="container-page">
      <div className="grid items-center gap-8 rounded-3xl bg-cotton px-6 py-12 md:grid-cols-2 md:px-14 md:py-16">
        <div>
          <h2 className="font-serif text-3xl leading-tight md:text-4xl">10% off your first order.</h2>
          <p className="mt-3 text-ink-soft">One email a month: new colours and restocks. Just your email: no app, no phone number. Unsubscribe in one click and you won't hear from us again.</p>
        </div>
        <form onSubmit={onSubmit} className="w-full" noValidate>
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 flex-1 rounded-full border border-ink/20 bg-cream px-5 outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
            <button type="submit" className="btn-primary" disabled={status === "loading"}>
              {status === "loading" ? "Joining…" : "Join"}
            </button>
          </div>
          {message && (
            <p role="status" className={`mt-3 text-sm ${status === "error" ? "text-red-700" : "text-forest"}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
