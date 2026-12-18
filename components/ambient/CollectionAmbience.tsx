"use client";

import { useEffect, useRef } from "react";
import { AmbientMedia } from "./AmbientMedia";
import type { Ambience } from "@/lib/ambience";

/**
 * Fixed backdrop for collection pages: the collection's film or photograph
 * fills the screen behind the title, then settles into a dark wood ground as
 * the visitor scrolls down into the products.
 *
 * The fade is driven by a plain scroll listener writing two CSS variables, so
 * it behaves the same in every browser and starts fully transparent.
 */
export function CollectionAmbience({ media }: { media: Ambience }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const fade = Math.min(1, Math.max(0, (y - 80) / 520));
      el.style.setProperty("--wood", fade.toFixed(3));
      if (!still) el.style.setProperty("--zoom", (1.04 + Math.min(1, y / 700) * 0.08).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-hearth"
      style={{ ["--wood" as string]: 0, ["--zoom" as string]: 1.04 }}
    >
      <div className="absolute inset-0 will-change-transform" style={{ transform: "scale(var(--zoom))" }}>
        <AmbientMedia media={media} priority />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(30,20,13,0.85),rgba(30,20,13,0.2)_60%,rgba(30,20,13,0.5))]" />
      <div className="wood absolute inset-0" style={{ opacity: "var(--wood)" }} />
      <div className="grain absolute inset-0" />
    </div>
  );
}
