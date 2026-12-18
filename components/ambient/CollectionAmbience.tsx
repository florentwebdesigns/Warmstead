"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { AmbientMedia } from "./AmbientMedia";
import type { Ambience } from "@/lib/ambience";

/**
 * Fixed backdrop for collection pages: the collection's film or photograph
 * fills the screen behind the title, then settles into a dark wood ground as
 * the visitor scrolls down into the products.
 */
export function CollectionAmbience({ media }: { media: Ambience }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const wood = useTransform(scrollY, [0, 520], [0, 1], { clamp: true });
  const scale = useTransform(scrollY, [0, 700], [1.04, reduce ? 1.04 : 1.12], { clamp: true });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#3d2316]">
      <motion.div className="absolute inset-0" style={{ scale }}>
        <AmbientMedia media={media} priority />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(30,20,13,0.85),rgba(30,20,13,0.2)_60%,rgba(30,20,13,0.5))]" />
      <motion.div className="wood absolute inset-0" style={{ opacity: wood }} />
      <div className="grain absolute inset-0" />
    </div>
  );
}
