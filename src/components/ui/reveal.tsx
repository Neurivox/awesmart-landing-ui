"use client";

import { motion, type HTMLMotionProps } from "motion/react";

/** Quiet scroll-in. One place to tune every reveal on the site. */
export function Reveal({ delay = 0, y = 14, as = "div", className, ...rest }: { delay?: number; y?: number; as?: "div" | "li" } & HTMLMotionProps<"div">) {
  const M = (as === "li" ? motion.li : motion.div) as typeof motion.div;
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...rest}
    />
  );
}

/** Hairline that draws itself left-to-right when scrolled into view. */
export function Rule({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      className={`h-px origin-left bg-rule ${className}`}
    />
  );
}
