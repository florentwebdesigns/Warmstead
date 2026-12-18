"use client";

import { motion, useReducedMotion } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Text settles upward into place once, when it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "p" | "h2" | "li" | "span";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduce ? 0.2 : 1.1, delay, ease }}
    >
      {children}
    </Tag>
  );
}

/**
 * Photographs open like a curtain drawn back from a window: a clip-path wipe
 * with a slow settle in scale. Used on editorial images only.
 */
export function ImageReveal({ children, className, from = "bottom" }: { children: React.ReactNode; className?: string; from?: "bottom" | "left" | "right" }) {
  const reduce = useReducedMotion();
  const hidden = { bottom: "inset(100% 0 0 0)", left: "inset(0 100% 0 0)", right: "inset(0 0 0 100%)" }[from];
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { clipPath: hidden }}
      whileInView={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0 0)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduce ? 0.2 : 1.4, ease }}
    >
      <motion.div
        className="relative h-full w-full"
        initial={reduce ? undefined : { scale: 1.12 }}
        whileInView={reduce ? undefined : { scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 2.2, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
