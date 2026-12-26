"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Delete, Pencil } from "lucide-react";
import { PerDigitAmount } from "./PerDigitAmount";

interface QrScreenProps {
  upiId: string;
  amount: string;
  amountError: string | null;
  onKeyPress: (key: string) => void;
  onOpenUpiEditor: () => void;
  onGenerate: () => void;
  isSheetOpen: boolean;
}

const KEYPAD_ROWS: string[][] = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  [".", "0", "backspace"],
];

export function QrScreen({
  upiId,
  amount,
  amountError,
  onKeyPress,
  onOpenUpiEditor,
  onGenerate,
  isSheetOpen,
}: QrScreenProps) {
  const numericAmount = Number.parseFloat(amount || "0");
  const isAmountPositive = Number.isFinite(numericAmount) && numericAmount > 0;
  const [pulseKey, setPulseKey] = useState(0);
  const [wasActive, setWasActive] = useState(isAmountPositive);

  // One-shot crisp spring attention nudge when Generate QR turns active
  if (isAmountPositive !== wasActive) {
    setWasActive(isAmountPositive);
    if (isAmountPositive) {
      setPulseKey((k) => k + 1);
    }
  }

  useEffect(() => {
    if (isSheetOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        onKeyPress(event.key);
      } else if (event.key === ".") {
        event.preventDefault();
        onKeyPress(".");
      } else if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        onKeyPress("backspace");
      } else if (event.key === "Enter" && isAmountPositive) {
        event.preventDefault();
        onGenerate();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSheetOpen, isAmountPositive, onGenerate, onKeyPress]);

  return (
    <motion.section
      aria-label="PayMee UPI QR generator"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.965, y: -6 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[calc(100dvh-108px)] w-full flex-col items-center px-6 pb-4 pt-7 sm:pt-9"
    >
      {/* Frosted Glass UPI ID Pill */}
      <motion.button
        type="button"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 520, damping: 28 }}
        onClick={onOpenUpiEditor}
        className="payme-glass-chip payme-focus inline-flex min-h-[42px] max-w-full cursor-pointer items-center gap-2 rounded-full px-5 py-2"
        style={{ color: "var(--pm-ink)" }}
        aria-label={upiId ? `Edit UPI ID ${upiId}` : "Set UPI ID"}
      >
        <span className="truncate text-[14.5px] font-semibold tracking-[-0.01em]">
          {upiId || "Set UPI ID"}
        </span>
        <Pencil
          className="h-[14.5px] w-[14.5px] shrink-0"
          style={{ color: "var(--pm-accent)" }}
          strokeWidth={2.4}
        />
      </motion.button>

      {/* Hero Per-Digit Animated INR Amount */}
      <div className="my-auto flex flex-col items-center justify-center py-4 sm:py-5">
        <PerDigitAmount value={amount} />
        <div className="mt-1.5 min-h-[18px]">
          {amountError && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              role="alert"
              className="text-center text-[12.5px] font-medium"
              style={{ color: "var(--pm-danger)" }}
            >
              {amountError}
            </motion.p>
          )}
        </div>
      </div>

      {/* Tactile Glass 3×4 Keypad */}
      <div
        className="w-full max-w-[292px] space-y-2 sm:space-y-2.5"
        role="group"
        aria-label="Amount keypad"
      >
        {KEYPAD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-center justify-between">
            {row.map((key) => {
              if (key === "backspace") {
                return (
                  <motion.button
                    key={key}
                    type="button"
                    aria-label="Backspace"
                    whileTap={{ scale: 0.86 }}
                    transition={{ type: "spring", stiffness: 580, damping: 26 }}
                    onClick={() => onKeyPress("backspace")}
                    className="payme-keypad-btn payme-focus cursor-pointer"
                  >
                    <Delete
                      className="h-[25px] w-[25px]"
                      strokeWidth={1.9}
                      fill="var(--pm-ink)"
                      color="#0d0e11"
                    />
                  </motion.button>
                );
              }
              if (key === ".") {
                return (
                  <motion.button
                    key={key}
                    type="button"
                    aria-label="Decimal point"
                    whileTap={{ scale: 0.86 }}
                    transition={{ type: "spring", stiffness: 580, damping: 26 }}
                    onClick={() => onKeyPress(".")}
                    className="payme-keypad-btn payme-focus payme-display cursor-pointer text-[30px] font-semibold leading-none"
                    style={{
                      color: amount.includes(".")
                        ? "var(--pm-ink-muted)"
                        : "var(--pm-ink)",
                    }}
                  >
                    .
                  </motion.button>
                );
              }
              return (
                <motion.button
                  key={key}
                  type="button"
                  whileTap={{ scale: 0.86 }}
                  transition={{ type: "spring", stiffness: 580, damping: 26 }}
                  onClick={() => onKeyPress(key)}
                  className="payme-keypad-btn payme-focus payme-display cursor-pointer text-[28px] font-semibold leading-none tabular-nums"
                >
                  {key}
                </motion.button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Solid Apple HIG Green Generate QR Button (zero gradient, zero glow) */}
      <div className="mt-5 w-full max-w-[332px] sm:mt-6">
        <motion.button
          key={pulseKey}
          type="button"
          onClick={onGenerate}
          aria-disabled={!isAmountPositive}
          initial={pulseKey > 0 ? { scale: 0.96 } : false}
          animate={pulseKey > 0 ? { scale: [0.96, 1.028, 1] } : { scale: 1 }}
          whileTap={isAmountPositive ? { scale: 0.96 } : undefined}
          transition={{ type: "spring", stiffness: 460, damping: 24 }}
          className={`payme-focus flex h-[54px] w-full cursor-pointer items-center justify-center rounded-full px-8 text-[15.5px] font-semibold tracking-[-0.01em] ${
            isAmountPositive ? "payme-btn-primary" : "payme-btn-primary-inactive"
          }`}
        >
          Generate QR
        </motion.button>
      </div>
    </motion.section>
  );
}
