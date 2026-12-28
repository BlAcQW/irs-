"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: "div" | "section";
  delay?: number;
  y?: number;
  once?: boolean;
  className?: string;
};

/**
 * Minimal, restrained scroll-reveal wrapper.
 * Fades + lifts the children into view once, then leaves them alone.
 * Honors prefers-reduced-motion by rendering a static container.
 */
export default function MotionReveal({
  children,
  as = "div",
  delay = 0,
  y = 20,
  once = true,
  className,
}: Props) {
  const reduced = useReducedMotion();
  const MotionTag = as === "section" ? motion.section : motion.div;

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
