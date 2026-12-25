"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Line-drawn branch that grows in when it enters the viewport. */
export function GrowingBranch({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const paths = [
    "M60 420 C 80 330, 120 260, 190 210 S 300 120, 340 30",
    "M150 240 C 120 220, 95 190, 92 150",
    "M215 190 C 250 185, 280 165, 300 135",
    "M265 130 C 245 105, 240 80, 248 52",
    "M110 300 C 80 300, 52 285, 36 258",
  ];
  const leaves = [
    "M92 150 c -22 -10 -30 -34 -22 -52 c 20 8 30 30 22 52z",
    "M300 135 c 6 -24 28 -38 48 -34 c -4 22 -26 36 -48 34z",
    "M248 52 c -16 -16 -16 -42 0 -54 c 14 14 14 40 0 54z",
    "M36 258 c -24 2 -42 -14 -44 -34 c 22 -2 40 14 44 34z",
    "M190 210 c 4 -24 24 -40 46 -38 c -2 22 -22 38 -46 38z",
  ];
  return (
    <svg aria-hidden viewBox="-20 -20 400 460" fill="none" className={className}>
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={i === 0 ? 2.2 : 1.6}
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: i === 0 ? 2.2 : 1.2, delay: i === 0 ? 0 : 0.8 + i * 0.25, ease: "easeInOut" }}
        />
      ))}
      {leaves.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="currentColor"
          fillOpacity={0.18}
          stroke="currentColor"
          strokeWidth={1.2}
          initial={reduce ? false : { opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          transition={{ duration: 0.7, delay: 1.6 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}

/** Slow, endless ribbon of words. */
export function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-serif text-2xl italic text-moss/80 sm:text-3xl">
            {t}
            <span aria-hidden className="inline-block h-2 w-2 rotate-45 bg-gold" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
