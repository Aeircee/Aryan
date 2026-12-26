"use client";

import { useEffect } from "react";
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

/**
 * Ultra-minimal QR screen:
 * Top editable UPI ID pill, animated ₹ amount, tactile 3×4 keypad, and Generate QR pill.
 */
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
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[calc(100dvh-108px)] w-full flex-col items-center px-6 pb-4 pt-7 sm:pt-9"
    >
      {/* Top Editable UPI ID Pill */}
      <button
        type="button"
        onClick={onOpenUpiEditor}
        className="payme-focus inline-flex min-h-[40px] max-w-full cursor-pointer items-center gap-2 rounded-full border px-4.5 py-2 transition-transform duration-150 active:scale-[0.97]"
        style={{
          backgroundColor: "var(--pm-chip)",
          borderColor: "var(--pm-border)",
          color: "var(--pm-ink)",
        }}
        aria-label={upiId ? `Edit UPI ID ${upiId}` : "Set UPI ID"}
      >
        <span className="truncate text-[15px] font-bold tracking-[-0.01em]">
          {upiId || "Set UPI ID"}
        </span>
        <Pencil
          className="h-[15px] w-[15px] shrink-0"
          style={{ color: "var(--pm-accent-icon)" }}
          strokeWidth={2.5}
        />
      </button>

      {/* Hero Per-Digit Animated INR Amount */}
      <div className="my-auto flex flex-col items-center justify-center py-4 sm:py-5">
        <PerDigitAmount value={amount} />
        <div className="mt-1 min-h-[16px]">
          {amountError && (
            <p
              role="alert"
              className="text-center text-[12.5px] font-medium"
              style={{ color: "var(--pm-danger)" }}
            >
              {amountError}
            </p>
          )}
        </div>
      </div>

      {/* Tactile 3×4 Numeric Keypad */}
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
                  <button
                    key={key}
                    type="button"
                    aria-label="Backspace"
                    onClick={() => onKeyPress("backspace")}
                    className="payme-keypad-btn payme-focus cursor-pointer"
                  >
                    <Delete
                      className="h-[26px] w-[26px]"
                      strokeWidth={2}
                      fill="var(--pm-ink)"
                      color="var(--pm-bg)"
                    />
                  </button>
                );
              }
              if (key === ".") {
                return (
                  <button
                    key={key}
                    type="button"
                    aria-label="Decimal point"
                    onClick={() => onKeyPress(".")}
                    className="payme-keypad-btn payme-focus payme-display cursor-pointer text-[30px] font-semibold leading-none"
                    style={{
                      color: amount.includes(".")
                        ? "var(--pm-ink-muted)"
                        : "var(--pm-ink)",
                    }}
                  >
                    .
                  </button>
                );
              }
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onKeyPress(key)}
                  className="payme-keypad-btn payme-focus payme-display cursor-pointer text-[29px] font-semibold leading-none tabular-nums"
                >
                  {key}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Primary Generate QR Capsule Button */}
      <div className="mt-5 w-full max-w-[332px] sm:mt-6">
        <button
          type="button"
          onClick={onGenerate}
          aria-disabled={!isAmountPositive}
          className={`payme-focus flex h-[56px] w-full cursor-pointer items-center justify-center rounded-full px-8 text-[15.5px] font-extrabold tracking-[-0.01em] ${
            isAmountPositive ? "payme-btn-primary" : "payme-btn-primary-inactive"
          }`}
        >
          Generate QR
        </button>
      </div>
    </motion.section>
  );
}
