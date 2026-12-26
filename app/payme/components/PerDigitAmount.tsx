"use client";

import { AnimatePresence, motion } from "framer-motion";

interface PerDigitAmountProps {
  value: string;
}

/**
 * Web recreation of PayMee Android's PerDigitAnimatedText.
 * Formats integer part with subtle Indian commas while sliding each changed digit vertically.
 */
function formatLiveDigits(raw: string): string {
  if (!raw) return "0";
  const [intRaw, fracRaw] = raw.split(".");
  const digits = intRaw || "0";
  let formattedInt = digits;
  if (digits.length > 3) {
    const last3 = digits.slice(-3);
    const rest = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    formattedInt = `${rest},${last3}`;
  }
  return raw.includes(".") ? `${formattedInt}.${fracRaw ?? ""}` : formattedInt;
}

export function PerDigitAmount({ value }: PerDigitAmountProps) {
  const isZero = !value || value === "0";
  const display = formatLiveDigits(value);
  const chars = Array.from(display);
  const sizeClass =
    display.length >= 9
      ? "text-[44px] sm:text-[50px]"
      : display.length >= 7
        ? "text-[52px] sm:text-[58px]"
        : "text-[64px] sm:text-[70px]";

  return (
    <div
      className={`payme-display inline-flex items-baseline justify-center font-bold leading-[1.08] tracking-[-0.03em] tabular-nums transition-colors duration-200 ${sizeClass}`}
      style={{
        color: isZero ? "var(--pm-ink-muted)" : "var(--pm-ink)",
        opacity: isZero ? 0.36 : 1,
      }}
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="select-none">₹</span>
      <span className="inline-flex items-baseline">
        {chars.map((char, index) => (
          <span
            key={index}
            className="relative inline-flex overflow-hidden align-baseline"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${index}-${char}`}
                initial={{ y: "42%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-42%", opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 460,
                  damping: 32,
                  mass: 0.7,
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
      </span>
    </div>
  );
}
