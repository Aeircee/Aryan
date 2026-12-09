"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import type { PromptItem } from "../data";
import styles from "./PromptCopyView.module.css";

interface PromptCopyViewProps {
  title: string;
  items: PromptItem[];
}

const HIG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fallback below for restricted clipboard contexts
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export default function PromptCopyView({ title, items }: PromptCopyViewProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (index: number, content: string) => {
    await copyText(content);
    setCopiedIndex(index);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopiedIndex(null);
    }, 1800);
  };

  return (
    <main className={styles.stage}>
      <div className={styles.container}>
        <motion.h1
          className={styles.heading}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: HIG_EASE }}
        >
          {title}
        </motion.h1>

        <div className={styles.buttonStack}>
          {items.map((item, index) => {
            const isCopied = copiedIndex === index;

            return (
              <motion.button
                key={item.label}
                type="button"
                onClick={() => handleCopy(index, item.content)}
                className={`${styles.promptButton} ${
                  isCopied ? styles.promptButtonCopied : ""
                }`}
                aria-label={`Copy ${item.label} prompt`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.06 * (index + 1),
                  ease: HIG_EASE,
                }}
                whileHover={{ y: -1 }}
                whileTap={{
                  scale: 0.975,
                  transition: {
                    type: "spring",
                    stiffness: 520,
                    damping: 32,
                    mass: 0.7,
                  },
                }}
              >
                <span className={styles.buttonLabel}>{item.label}</span>

                <span className={styles.rightSlot}>
                  <AnimatePresence mode="wait" initial={false}>
                    {isCopied ? (
                      <motion.span
                        key="copied-label"
                        className={styles.copiedTag}
                        initial={{ opacity: 0, x: 4 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -4 }}
                        transition={{ duration: 0.16, ease: HIG_EASE }}
                      >
                        Copied
                      </motion.span>
                    ) : null}
                  </AnimatePresence>

                  <span className={styles.iconBox} aria-hidden="true">
                    <AnimatePresence mode="wait" initial={false}>
                      {isCopied ? (
                        <motion.span
                          key="check"
                          style={{ display: "inline-flex" }}
                          initial={{ opacity: 0, scale: 0.65 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.65 }}
                          transition={{
                            type: "spring",
                            stiffness: 560,
                            damping: 28,
                          }}
                        >
                          <Check size={16} strokeWidth={2.3} />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          style={{ display: "inline-flex" }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.14, ease: HIG_EASE }}
                        >
                          <Copy size={15} strokeWidth={1.9} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
