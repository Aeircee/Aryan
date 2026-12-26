"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Delete, Pencil } from "lucide-react";
import { PerDigitAmount } from "./PerDigitAmount";

interface QrScreenProps {
  upiId: string;
  payeeName: string;
  note: string;
  amount: string;
  amountError: string | null;
  onKeyPress: (key: string) => void;
  onOpenDetails: () => void;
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
 * Direct visual recreation of PayMee Android's QRScreen:
 * Centered PayMee title, editable UPI ID pill, animated per-digit ₹ amount,
 * tactile circular 3×4 keypad, and glowing #5EFF4F Generate QR capsule button.
 */
export function QrScreen({
  upiId,
  payeeName,
  note,
  amount,
  amountError,
  onKeyPress,
  onOpenDetails,
  onGenerate,
  isSheetOpen,
}: QrScreenProps) {
  const numericAmount = Number.parseFloat(amount || "0");
  const isAmountPositive = Number.isFinite(numericAmount) && numericAmount > 0;

  // Allow natural physical keyboard input on desktop without needing an input box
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

  const subtitleParts = [payeeName, note].filter(Boolean);

  return (
    <motion.section
      aria-label="PayMee UPI QR generator"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[calc(100dvh-108px)] w-full flex-col items-center px-6 pb-3 pt-5 sm:pt-6"
    >
      {/* Top Centered Brand Title — matches APK */}
      <h1
        className="payme-display text-[18px] font-extrabold tracking-[0.04em]"
        style={{ color: "var(--pm-ink)" }}
      >
        PayMee
      </h1>

      {/* Editable UPI ID Pill Chip — matches APK */}
      <button
        type="button"
        onClick={onOpenDetails}
        className="payme-focus mt-3.5 inline-flex min-h-[38px] max-w-full cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 transition-transform duration-150 active:scale-[0.97] sm:mt-4"
        style={{
          backgroundColor: "var(--pm-chip)",
          borderColor: "var(--pm-border)",
          color: "var(--pm-ink)",
        }}
        aria-label={
          upiId
            ? `Edit UPI ID ${upiId}, payee name, or payment note`
            : "Set UPI ID, payee name, or payment note"
        }
      >
        <span className="truncate text-[14.5px] font-bold tracking-[-0.01em]">
          {upiId || "Set UPI ID"}
        </span>
        <Pencil
          className="h-[15px] w-[15px] shrink-0"
          style={{ color: "var(--pm-accent-icon)" }}
          strokeWidth={2.5}
        />
      </button>

      {/* Subtle optional name/note chip or gentle hint */}
      <button
        type="button"
        onClick={onOpenDetails}
        className="payme-focus mt-1.5 max-w-[280px] cursor-pointer truncate rounded-full px-2 py-0.5 text-[12px] font-medium transition-opacity hover:opacity-100"
        style={{
          color: "var(--pm-ink-muted)",
          opacity: subtitleParts.length > 0 ? 0.92 : 0.72,
        }}
      >
        {subtitleParts.length > 0
          ? subtitleParts.join(" · ")
          : "Add payee name or note"}
      </button>

      {/* Hero Per-Digit Animated INR Amount */}
      <div className="my-auto flex flex-col items-center justify-center py-3 sm:py-4">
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

      {/* Tactile 3×4 Numeric Keypad — mirrors APK */}
      <div
        className="w-full max-w-[292px] space-y-1.5 sm:space-y-2"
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

      {/* Primary Generate QR Capsule Button — mirrors APK */}
      <div className="mt-4 w-full max-w-[332px] sm:mt-5">
        <button
          type="button"
          onClick={onGenerate}
          aria-disabled={!isAmountPositive}
          className={`payme-focus flex h-[54px] w-full cursor-pointer items-center justify-center rounded-full px-8 text-[15.5px] font-extrabold tracking-[-0.01em] ${
            isAmountPositive ? "payme-btn-primary" : "payme-btn-primary-inactive"
          }`}
        >
          Generate QR
        </button>
      </div>
    </motion.section>
  );
}
