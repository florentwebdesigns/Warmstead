"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { Ambience } from "@/lib/ambience";

/**
 * A full-bleed background film or photograph. Films only play while on screen,
 * pick a smaller file on narrow or data-saving connections, and fall back to
 * their poster frame when the visitor prefers reduced motion.
 */
export function AmbientMedia({ media, className = "", priority = false }: { media: Ambience; className?: string; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [small, setSmall] = useState<boolean | null>(null);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the viewport is only known on the client
    setSmall(window.innerWidth < 900 || Boolean(conn?.saveData));
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, small]);

  const style = { objectPosition: media.position };
  const cls = `absolute inset-0 h-full w-full object-cover ${className}`;

  if (media.kind === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- decorative backdrop, already sized for the web
      <img
        src={media.src}
        srcSet={`${media.srcSmall} 768w, ${media.src} 1376w`}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        className={cls}
        style={style}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    );
  }

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- poster shows instantly while the film loads */}
      <img src={media.poster} alt="" aria-hidden="true" className={cls} style={style} fetchPriority={priority ? "high" : "auto"} />
      {small !== null && !reduce && (
        <video
          ref={ref}
          key={small ? "s" : "l"}
          src={small ? media.srcSmall : media.src}
          poster={media.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          className={cls}
          style={style}
        />
      )}
    </>
  );
}
