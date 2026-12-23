"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronIcon } from "@/components/Icons";
import type { NavCollection } from "./Header";

/**
 * A row of collection chips directly under the header, so shoppers can jump
 * into a category from the first screen. Swipe on touch; on desktop it scrolls
 * with the trackpad or the arrow buttons, with soft fades at the edges.
 */
export function CollectionStrip({
  collections,
  pathname,
  light,
}: {
  collections: NavCollection[];
  pathname: string;
  /** Ivory text over a film or photo (the header is see-through). */
  light: boolean;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const start = el.scrollLeft <= 2;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setEdges((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);

  useEffect(() => {
    measure();
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, collections.length]);

  // Bring the collection you're on into view.
  useEffect(() => {
    const active = scroller.current?.querySelector<HTMLElement>('[aria-current="page"]');
    active?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [pathname]);

  if (collections.length === 0) return null;

  const nudge = (dir: 1 | -1) => {
    const el = scroller.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const chip = light
    ? "border-ivory/20 bg-ivory/[0.07] hover:border-ivory/45 hover:bg-ivory/15"
    : "border-espresso/12 bg-linen/70 hover:border-espresso/35 hover:bg-oat/70";
  const chipOn = light ? "border-ivory bg-ivory text-espresso" : "border-espresso bg-espresso text-ivory";
  const arrow = light ? "bg-hearth/55 text-ivory hover:bg-hearth/80" : "bg-ivory text-espresso shadow-[0_1px_6px_rgba(48,32,22,0.15)] hover:bg-linen";

  return (
    <nav aria-label="Shop by collection" className="relative h-[var(--strip-h)]">
      <div
        ref={scroller}
        onScroll={measure}
        className="fade-x no-scrollbar h-full snap-x snap-proximity overflow-x-auto overscroll-x-contain scroll-px-[var(--gutter)]"
        style={{ ["--fade-l" as string]: edges.start ? "0px" : "3rem", ["--fade-r" as string]: edges.end ? "0px" : "3rem" }}
      >
        <ul className="mx-auto flex h-full w-max items-start gap-2 px-[var(--gutter)] sm:gap-2.5">
          {collections.map((c) => {
            const href = `/collections/${c.handle}`;
            const on = pathname === href;
            return (
              <li key={c.handle} className="snap-start">
                <Link
                  href={href}
                  aria-current={on ? "page" : undefined}
                  className={`group flex h-10 items-center gap-2.5 rounded-full border py-1 pr-4 pl-1 text-[0.8125rem] font-medium whitespace-nowrap transition-[background-color,border-color,color] duration-300 ${on ? chipOn : chip}`}
                >
                  <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-oat">
                    <Image
                      src={c.imageUrl ?? c.photo.src}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover transition-transform duration-500 ease-[var(--ease-hearth)] group-hover:scale-110"
                      style={{ objectPosition: c.imageUrl ? undefined : c.photo.position }}
                    />
                  </span>
                  {c.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {!edges.start && (
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Scroll collections left"
          className={`absolute top-0 left-[calc(var(--gutter)-0.75rem)] hidden size-10 place-items-center rounded-full backdrop-blur-sm transition-colors md:grid ${arrow}`}
        >
          <ChevronIcon className="size-4 rotate-90" />
        </button>
      )}
      {!edges.end && (
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Scroll collections right"
          className={`absolute top-0 right-[calc(var(--gutter)-0.75rem)] hidden size-10 place-items-center rounded-full backdrop-blur-sm transition-colors md:grid ${arrow}`}
        >
          <ChevronIcon className="size-4 -rotate-90" />
        </button>
      )}
    </nav>
  );
}
