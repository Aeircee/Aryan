"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

interface MorphGlyph {
  id: string;
  char: string;
}

interface TextMorphProps {
  words: string[];
  interval?: number;
  className?: string;
}

function buildInitialGlyphs(word: string, seed: number): MorphGlyph[] {
  return word.split("").map((char, idx) => ({
    id: `m-${seed}-${idx}-${char}`,
    char,
  }));
}

/*
 * Pairs shared characters between consecutive words (case-insensitive) so
 * matching letters glide smoothly into their new horizontal positions while
 * outgoing and incoming letters morph via liquid scale + focus-blur.
 */
function buildNextGlyphs(
  prev: MorphGlyph[],
  nextWord: string,
  seed: number
): MorphGlyph[] {
  const usedPrev = new Set<number>();

  return nextWord.split("").map((char, idx) => {
    const lower = char.toLowerCase();
    const matchIndex = prev.findIndex(
      (g, pIdx) => !usedPrev.has(pIdx) && g.char.toLowerCase() === lower
    );

    if (matchIndex !== -1) {
      usedPrev.add(matchIndex);
      return { id: prev[matchIndex].id, char };
    }

    return { id: `m-${seed}-${idx}-${char}`, char };
  });
}

export default function TextMorph({
  words,
  interval = 2400,
  className = "",
}: TextMorphProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { amount: 0.35 });
  const reducedMotion = Boolean(useReducedMotion());

  const [paused, setPaused] = useState(false);
  const [state, setState] = useState<{
    index: number;
    seed: number;
    glyphs: MorphGlyph[];
  }>(() => ({
    index: 0,
    seed: 0,
    glyphs: buildInitialGlyphs(words[0] ?? "", 0),
  }));

  const advance = useCallback(() => {
    setState((prev) => {
      if (words.length <= 1) return prev;
      const nextIndex = (prev.index + 1) % words.length;
      const nextSeed = prev.seed + 1;
      return {
        index: nextIndex,
        seed: nextSeed,
        glyphs: buildNextGlyphs(prev.glyphs, words[nextIndex], nextSeed),
      };
    });
  }, [words]);

  useEffect(() => {
    if (!isInView || paused || words.length <= 1) return;
    const timer = window.setInterval(advance, interval);
    return () => window.clearInterval(timer);
  }, [advance, interval, isInView, paused, words.length]);

  const currentWord = words[state.index] ?? "";

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={advance}
      className="flex cursor-pointer select-none items-center justify-center"
    >
      <motion.h2
        layout
        aria-label={currentWord}
        className={`relative inline-flex items-baseline justify-center whitespace-nowrap font-sans font-bold leading-none tracking-[-0.04em] text-white ${className}`}
        transition={{
          layout: reducedMotion
            ? { duration: 0.01 }
            : { type: "spring", stiffness: 260, damping: 28, mass: 0.65 },
        }}
      >
        <span className="sr-only">{currentWord}</span>
        <AnimatePresence mode="popLayout" initial={false}>
          {state.glyphs.map((glyph, idx) => (
            <motion.span
              key={glyph.id}
              aria-hidden="true"
              layout="position"
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: 12,
                      scaleX: 0.55,
                      scaleY: 0.88,
                      filter: "blur(12px)",
                    }
              }
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      y: 0,
                      scaleX: 1,
                      scaleY: 1,
                      filter: "blur(0px)",
                    }
              }
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: -12,
                      scaleX: 0.55,
                      scaleY: 0.88,
                      filter: "blur(12px)",
                    }
              }
              transition={
                reducedMotion
                  ? { duration: 0.2 }
                  : {
                      opacity: { duration: 0.42, ease: [0.22, 1, 0.36, 1], delay: idx * 0.025 },
                      y: { duration: 0.48, ease: [0.22, 1, 0.36, 1], delay: idx * 0.025 },
                      scaleX: { duration: 0.48, ease: [0.22, 1, 0.36, 1], delay: idx * 0.025 },
                      scaleY: { duration: 0.48, ease: [0.22, 1, 0.36, 1], delay: idx * 0.025 },
                      filter: { duration: 0.44, ease: [0.22, 1, 0.36, 1], delay: idx * 0.025 },
                      layout: { type: "spring", stiffness: 280, damping: 28, mass: 0.6 },
                    }
              }
              className="inline-block will-change-transform"
              style={{ transformOrigin: "center bottom" }}
            >
              {glyph.char === " " ? "\u00A0" : glyph.char}
            </motion.span>
          ))}
        </AnimatePresence>
      </motion.h2>
    </div>
  );
}
