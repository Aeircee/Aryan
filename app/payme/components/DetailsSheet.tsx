"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { validateUpiId } from "../lib/upi";

interface DetailsSheetProps {
  open: boolean;
  upiId: string;
  submitLabel: string;
  title: string;
  subtitle: string;
  onClose: () => void;
  onSave: (upiId: string) => void;
}

export function DetailsSheet({
  open,
  upiId,
  submitLabel,
  title,
  subtitle,
  onClose,
  onSave,
}: DetailsSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <DetailsSheetBody
          key={`${upiId}|${title}`}
          upiId={upiId}
          submitLabel={submitLabel}
          title={title}
          subtitle={subtitle}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </AnimatePresence>
  );
}

function DetailsSheetBody({
  upiId,
  submitLabel,
  title,
  subtitle,
  onClose,
  onSave,
}: Omit<DetailsSheetProps, "open">) {
  const [upiInput, setUpiInput] = useState(upiId);
  const [error, setError] = useState<string | null>(null);
  const upiRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      upiRef.current?.focus();
    }, 60);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const uErr = validateUpiId(upiInput);
    setError(uErr);

    if (uErr) {
      upiRef.current?.focus();
      return;
    }

    onSave(upiInput.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payme-upi-sheet-title"
    >
      <motion.button
        type="button"
        tabIndex={-1}
        aria-label="Close UPI ID editor"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="absolute inset-0 cursor-default border-0"
        style={{ backgroundColor: "var(--pm-backdrop)" }}
      />

      <motion.form
        onSubmit={handleSubmit}
        noValidate
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 28, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className="relative z-10 w-full max-w-[400px] rounded-t-[34px] p-6 sm:rounded-[32px]"
        style={{
          backgroundColor: "var(--pm-surface)",
          boxShadow: "0 -6px 36px rgba(0, 0, 0, 0.14)",
          paddingBottom: "max(28px, env(safe-area-inset-bottom))",
        }}
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-4 h-1 w-10 rounded-full sm:hidden"
          style={{ backgroundColor: "var(--pm-border-strong)" }}
        />

        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="payme-upi-sheet-title"
              className="payme-display text-[22px] font-bold tracking-[-0.025em]"
              style={{ color: "var(--pm-ink)" }}
            >
              {title}
            </h2>
            <p
              className="mt-1 text-[13.5px]"
              style={{ color: "var(--pm-ink-muted)" }}
            >
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="payme-focus flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full"
            style={{
              backgroundColor: "var(--pm-field)",
              color: "var(--pm-ink-muted)",
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">
          <input
            ref={upiRef}
            id="sheet-upi-id"
            type="text"
            inputMode="email"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="yourname@upi"
            aria-label="UPI ID"
            value={upiInput}
            aria-invalid={Boolean(error)}
            onChange={(e) => {
              setUpiInput(e.target.value);
              if (error) setError(null);
            }}
            className="payme-field h-[56px] w-full rounded-[24px] px-5 text-[16px] font-medium"
          />
          {error && (
            <p
              role="alert"
              className="mt-2 px-2 text-[12.5px] font-medium"
              style={{ color: "var(--pm-danger)" }}
            >
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="payme-btn-primary payme-focus mt-5 flex h-[54px] w-full cursor-pointer items-center justify-center rounded-full px-6 text-[15.5px] font-bold"
        >
          {submitLabel}
        </button>
      </motion.form>
    </div>
  );
}
