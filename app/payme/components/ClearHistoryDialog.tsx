"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ClearHistoryDialogProps {
  open: boolean;
  count: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ClearHistoryDialog({
  open,
  count,
  onCancel,
  onConfirm,
}: ClearHistoryDialogProps) {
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

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="payme-clear-title"
          aria-describedby="payme-clear-desc"
        >
          <motion.button
            type="button"
            aria-label="Cancel clearing history"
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
            className="payme-glass-sheet relative z-10 w-full max-w-[344px] rounded-[28px] p-6 text-center"
          >
            <h2
              id="payme-clear-title"
              className="payme-display text-[19px] font-bold tracking-[-0.02em]"
              style={{ color: "var(--pm-ink)" }}
            >
              Clear all history?
            </h2>
            <p
              id="payme-clear-desc"
              className="mt-2 text-[14px] leading-[1.45]"
              style={{ color: "var(--pm-ink-muted)" }}
            >
              {`This removes all ${count} completed payment ${count === 1 ? "record" : "records"} and resets totals on this browser.`}
            </p>
            <div className="mt-6 flex gap-2.5">
              <button
                ref={cancelRef}
                type="button"
                onClick={onCancel}
                className="payme-btn-secondary payme-focus min-h-[44px] flex-1 cursor-pointer rounded-full px-4 text-[14px] font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="payme-btn-danger payme-focus min-h-[44px] flex-1 cursor-pointer rounded-full px-4 text-[14px] font-semibold"
              >
                Clear All
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
