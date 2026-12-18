"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const headline = ["Make every", "moment feel cozy."];

export function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  // Gentle parallax: the room drifts slower than the page as you scroll away.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduce) {
      v.pause();
      return;
    }
    // Pick the lighter file on small or data-saving connections.
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const small = window.matchMedia("(max-width: 900px)").matches;
    v.src = conn?.saveData || small ? "/media/hero-living-room-1280.mp4" : "/media/hero-living-room-1920.mp4";
    v.play().catch(() => v.pause());
  }, [reduce]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  return (
    <section ref={section} className="relative isolate h-[calc(100svh-2.25rem)] min-h-[36rem] overflow-hidden bg-hearth text-ivory">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10 origin-top">
        {/* Poster is a real <img> so it paints immediately and is the LCP element. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/hero-living-room-poster.jpg"
          srcSet="/media/hero-living-room-poster-960.jpg 960w, /media/hero-living-room-poster.jpg 1920w"
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[58%_50%]"
        />
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="auto"
          poster="/media/hero-living-room-poster.jpg"
          onCanPlay={() => setReady(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-[58%_50%] transition-opacity duration-[1.6s] ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {/* Warm veils: deepen the floor for type, keep the window light glowing. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(30,20,13,0.86)_0%,rgba(30,20,13,0.55)_32%,rgba(30,20,13,0.08)_62%,rgba(30,20,13,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,20,13,0.62)_0%,rgba(30,20,13,0.3)_38%,transparent_62%)]" />
        <div className="grain absolute inset-0" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="wrap relative flex h-full flex-col justify-end pb-[clamp(2.5rem,7vh,5.5rem)]">
        <div className="max-w-[76rem]">
          <motion.p
            className="marker mb-6 flex items-center gap-4 text-oat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: reduce ? 0 : 0.3 }}
          >
            <span aria-hidden="true" className="h-px w-10 bg-caramel" />
            The art of feeling at home
          </motion.p>

          <h1 className="display text-[clamp(3rem,1.2rem+6.6vw,7.75rem)]">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={reduce ? { opacity: 0 } : { y: "105%" }}
                  animate={reduce ? { opacity: 1 } : { y: "0%" }}
                  transition={{ duration: 1.3, delay: reduce ? 0 : 0.45 + i * 0.14, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: reduce ? 0 : 1, ease }}
            className="mt-7 flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-16"
          >
            <p className="lede max-w-[31rem] text-oat">
              Discover thoughtful home essentials, comforting favorites, and little things that make everyday living feel warmer.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/collections/all" className="btn btn-ivory">
                Explore the collection
              </Link>
              <Link href="/about" className="link-draw text-[0.8125rem] font-medium tracking-[0.14em] uppercase">
                Discover Warmstead
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <button
        type="button"
        onClick={toggle}
        className="absolute top-[calc(var(--header-h)+1rem)] right-[var(--gutter)] flex items-center lg:top-auto lg:bottom-[clamp(2.5rem,7vh,5.5rem)] gap-3 text-[0.6875rem] tracking-[0.16em] text-oat/80 uppercase transition-colors hover:text-ivory lg:flex"
        aria-label={playing ? "Pause background video" : "Play background video"}
      >
        <span className="grid size-9 place-items-center rounded-full border border-oat/40">
          {playing ? (
            <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden="true">
              <path d="M3 2v8M9 2v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden="true">
              <path d="M3.5 2.2v7.6L10 6z" fill="currentColor" />
            </svg>
          )}
        </span>
        <span className="hidden lg:inline">{playing ? "Pause" : "Play"}</span>
      </button>
    </section>
  );
}
