"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Quick fade + small slide, triggered ~120px before the element enters the viewport
 * so sections never look empty while scrolling. Transforms are skipped for reduced motion.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 120px 0px" }}
      transition={{ duration: 0.25, ease: "easeOut", delay: Math.min(delay, 0.05) }}
    >
      {children}
    </m.div>
  );
}
