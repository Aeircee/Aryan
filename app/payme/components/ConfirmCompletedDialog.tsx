"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { formatInrDisplay } from "../lib/upi";

interface ConfirmCompletedDialogProps {
  open: boolean;
  amount: number;
  upiId: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmCompletedDialog({
  open,
  amount,
  upiId,
  onCancel,
  onConfirm,
}: ConfirmCompletedDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    cancelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCancel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onCancel]);

  const amountLabel = formatInrDisplay(amount);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="payme-confirm-title"
          aria-describedby="payme-confirm-desc"
        >
          <motion.button
            type="button"
            aria-label="Cancel confirming payment"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onCancel}
            className="absolute inset-0 cursor-default border-0 backdrop-blur-[6px]"
            style={{ backgroundColor: "var(--pm-backdrop)" }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 6 }}
            transition={{ type: "spring", stiffness: 440, damping: 30 }}
            className="payme-glass-sheet relative z-10 w-full max-w-[356px] rounded-[28px] p-6 text-center"
          >
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 460, damping: 22, delay: 0.05 }}
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border"
              style={{
                backgroundColor: "var(--pm-accent-soft)",
                borderColor: "var(--pm-accent-border)",
                color: "var(--pm-accent)",
              }}
            >
              <CheckCircle2 className="h-6 w-6" strokeWidth={2.2} />
            </motion.div>

            <h2
              id="payme-confirm-title"
              className="payme-display mt-3.5 text-[20px] font-bold tracking-[-0.02em]"
              style={{ color: "var(--pm-ink)" }}
            >
              {`Mark ${amountLabel} completed?`}
            </h2>

            <p
              id="payme-confirm-desc"
              className="mt-2 text-[13.5px] leading-[1.48]"
              style={{ color: "var(--pm-ink-muted)" }}
            >
              {`Confirm only after verifying ${amountLabel} (${upiId}) in your UPI app or bank statement. Saved manually — not auto-verified.`}
            </p>

            <div className="mt-6 flex gap-2.5">
              <button
                ref={cancelRef}
                type="button"
                onClick={onCancel}
                className="payme-btn-secondary payme-focus min-h-[46px] flex-1 cursor-pointer rounded-full px-4 text-[14px] font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="payme-btn-primary payme-focus min-h-[46px] flex-1 cursor-pointer rounded-full px-4 text-[14px] font-semibold"
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
