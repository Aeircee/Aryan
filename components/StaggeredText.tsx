"use client";

import React, { useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface StaggeredTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "span" | "p";
  splitBy?: "chars" | "words";
  stagger?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

/*
 * Masked staggered text entrance (letter/word stagger in on scroll).
 * Built with generous horizontal/vertical glyph padding so rounded caps
 * and crossbars (e.g. C, o, t) are never clipped.
 */
export default function StaggeredText({
  text,
  as = "span",
  splitBy = "chars",
  stagger = 0.048,
  duration = 0.62,
  delay = 0.04,
  className = "",
}: StaggeredTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reducedMotion = Boolean(useReducedMotion());

  const tokens = useMemo(() => {
    if (splitBy === "words") {
      return text.split(" ").map((word, idx, arr) => ({
        value: idx < arr.length - 1 ? `${word}\u00A0` : word,
        key: `${word}-${idx}`,
      }));
    }
    return Array.from(text).map((char, idx) => ({
      value: char === " " ? "\u00A0" : char,
      key: `${char}-${idx}`,
    }));
  }, [text, splitBy]);

  const Tag = as;

  return (
    <div ref={ref} className="inline-flex items-center justify-center">
      <Tag className={`inline-flex items-center justify-center ${className}`} aria-label={text}>
        {tokens.map((tok, i) => (
          <span
            key={tok.key}
            aria-hidden="true"
            className="inline-flex overflow-hidden py-[0.14em] px-[0.02em] mx-[-0.02em]"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={reducedMotion ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
              animate={
                reducedMotion || inView
                  ? { y: "0%", opacity: 1 }
                  : { y: "110%", opacity: 0 }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      duration,
                      delay: delay + i * stagger,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
            >
              {tok.value}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
