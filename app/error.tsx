"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap flex min-h-[70vh] flex-col items-start justify-center pt-[var(--header-h)]">
      <h1 className="display text-[clamp(2.6rem,2rem+3vw,4.5rem)]">Something went cold.</h1>
      <p className="lede mt-5 max-w-md text-walnut">This page didn&rsquo;t load. Try again, or head back home.</p>
      <div className="mt-10 flex gap-4">
        <button type="button" onClick={reset} className="btn btn-solid">
          Try again
        </button>
        <Link href="/" className="btn btn-line">
          Go home
        </Link>
      </div>
    </div>
  );
}
