"use client";

import { useState } from "react";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setState(res.ok ? "done" : "error");
  }

  return (
    <section
      id="waitlist"
      className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-24 text-center"
    >
      <h2 className="text-3xl font-semibold tracking-tight text-balance">
        Be first in the queue
      </h2>
      <p className="max-w-md text-fg-muted">
        We&apos;re onboarding a small batch of teams while the generation
        pipeline matures.
      </p>
      {state === "done" ? (
        <p className="rounded-full border border-border-subtle bg-surface px-6 py-3 font-mono text-sm text-primary">
          you&apos;re on the list ✓
        </p>
      ) : (
        <form onSubmit={submit} className="flex w-full max-w-md gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@studio.com"
            aria-label="Email address"
            className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3 text-sm outline-none placeholder:text-fg-muted focus:border-primary"
          />
          <button
            type="submit"
            disabled={state === "sending"}
            className="shrink-0 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-strong disabled:opacity-50"
          >
            {state === "sending" ? "…" : "Join"}
          </button>
        </form>
      )}
      {state === "error" && (
        <p role="alert" className="font-mono text-xs text-fg-muted">
          something broke — try again
        </p>
      )}
    </section>
  );
}
