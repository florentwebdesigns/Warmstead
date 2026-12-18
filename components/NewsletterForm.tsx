"use client";

import { useActionState } from "react";
import { subscribe, type NewsletterState } from "@/lib/actions/newsletter";
import { ArrowIcon } from "@/components/Icons";

const initial: NewsletterState = { status: "idle", message: "" };

export function NewsletterForm({ tone = "dark", id = "newsletter" }: { tone?: "dark" | "light"; id?: string }) {
  const [state, action, pending] = useActionState(subscribe, initial);
  const done = state.status === "success";

  return (
    <form action={action} className="w-full" noValidate>
      <label htmlFor={`${id}-email`} className="mb-2 block text-sm">
        Email address
      </label>
      <div className={`flex border-b ${tone === "dark" ? "border-espresso/40 focus-within:border-espresso" : "border-ivory/40 focus-within:border-ivory"} transition-colors`}>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={done}
          placeholder="you@example.com"
          aria-describedby={`${id}-msg`}
          aria-invalid={state.status === "error" || undefined}
          className="min-h-[3.25rem] w-full bg-transparent text-lg outline-none placeholder:opacity-50"
        />
        {/* Honeypot for bots; hidden from people and assistive tech. */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={pending || done}
          className="inline-flex shrink-0 items-center gap-2 pl-4 text-[0.75rem] font-medium tracking-[0.14em] uppercase disabled:opacity-60"
        >
          {pending ? "Joining…" : done ? "Joined" : "Join"}
          {!pending && !done && <ArrowIcon />}
        </button>
      </div>
      <p id={`${id}-msg`} role="status" aria-live="polite" className={`mt-3 min-h-[1.5em] text-sm ${state.status === "error" ? (tone === "dark" ? "text-caramel-deep" : "text-caramel") : ""}`}>
        {state.message}
      </p>
    </form>
  );
}
