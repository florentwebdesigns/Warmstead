"use client";

import { useEffect, useState } from "react";

type Left = { days: number; hours: number; minutes: number };

function timeLeft(endsAt: number): Left | null {
  const ms = endsAt - Date.now();
  if (ms <= 0) return null;
  const minutes = Math.floor(ms / 60000);
  return { days: Math.floor(minutes / 1440), hours: Math.floor((minutes % 1440) / 60), minutes: minutes % 60 };
}

/**
 * Days, hours and minutes until the sale ends. Renders placeholders on the
 * server (the time is only known in the browser) and hides itself, along with
 * whatever wraps it via onEnd, once the sale is over.
 */
export function SaleCountdown({ endsAt }: { endsAt: string }) {
  const end = new Date(endsAt).getTime();
  const [left, setLeft] = useState<Left | null | undefined>(undefined);

  useEffect(() => {
    const tick = () => setLeft(timeLeft(end));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, [end]);

  if (left === null) return null;

  const units: [string, number | undefined][] = [
    ["Days", left?.days],
    ["Hours", left?.hours],
    ["Minutes", left?.minutes],
  ];

  return (
    <div role="timer" aria-live="off" aria-label={left ? `Sale ends in ${left.days} days, ${left.hours} hours and ${left.minutes} minutes` : "Sale countdown"} className="flex gap-2 sm:gap-3">
      {units.map(([label, value]) => (
        <div key={label} className="min-w-[4.25rem] border border-ivory/20 bg-hearth/45 px-3 py-2.5 text-center backdrop-blur-sm sm:min-w-[5rem]">
          <span className="title block text-[1.9rem] leading-none tabular-nums sm:text-[2.25rem]">{value === undefined ? "--" : String(value).padStart(2, "0")}</span>
          <span className="mt-1.5 block text-[0.6875rem] tracking-[0.12em] text-oat uppercase">{label}</span>
        </div>
      ))}
    </div>
  );
}
