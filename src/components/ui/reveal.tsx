"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const animation = (delay: number, y: number) =>
  ({
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }) as const;

type Options = { delay?: number; y?: number };

/** Muncul halus saat elemen masuk viewport (sekali saja). */
export function Reveal({ delay = 0, y = 18, ...props }: HTMLMotionProps<"div"> & Options) {
  return <motion.div {...animation(delay, y)} {...props} />;
}

/** Versi <li> dari Reveal, untuk dipakai di dalam <ul>/<ol>. */
export function RevealItem({ delay = 0, y = 18, ...props }: HTMLMotionProps<"li"> & Options) {
  return <motion.li {...animation(delay, y)} {...props} />;
}
