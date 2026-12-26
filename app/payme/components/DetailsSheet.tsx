"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  MAX_NOTE_LENGTH,
  MAX_PAYEE_NAME_LENGTH,
  sanitizeOptionalField,
  validateNote,
  validatePayeeName,
  validateUpiId,
} from "../lib/upi";

interface DetailsSheetProps {
  open: boolean;
  upiId: string;
  payeeName: string;
  note: string;
  submitLabel: string;
  title: string;
  subtitle: string;
  onClose: () => void;
  onSave: (values: { upiId: string; payeeName: string; note: string }) => void;
}

export function DetailsSheet({
  open,
  upiId,
  payeeName,
  note,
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
          key={`${upiId}|${payeeName}|${note}|${title}`}
          upiId={upiId}
          payeeName={payeeName}
          note={note}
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
  payeeName,
  note,
  submitLabel,
  title,
  subtitle,
  onClose,
  onSave,
}: Omit<DetailsSheetProps, "open">) {
  const [upiInput, setUpiInput] = useState(upiId);
  const [payeeInput, setPayeeInput] = useState(payeeName);
  const [noteInput, setNoteInput] = useState(note);
  const [error, setError] = useState<string | null>(null);
  const [payeeError, setPayeeError] = useState<string | null>(null);
  const [noteError, setNoteError] = useState<string | null>(null);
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
    const pErr = validatePayeeName(payeeInput);
    const nErr = validateNote(noteInput);

    setError(uErr);
    setPayeeError(pErr);
    setNoteError(nErr);

    if (uErr) {
      upiRef.current?.focus();
      return;
    }
    if (pErr || nErr) return;

    onSave({
      upiId: upiInput.trim(),
      payeeName: sanitizeOptionalField(payeeInput, MAX_PAYEE_NAME_LENGTH),
      note: sanitizeOptionalField(noteInput, MAX_NOTE_LENGTH),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payme-details-title"
    >
          <motion.button
            type="button"
            tabIndex={-1}
            aria-label="Close payment details"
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
            className="relative z-10 w-full max-w-[420px] rounded-t-[34px] p-6 sm:rounded-[32px]"
            style={{
              backgroundColor: "var(--pm-surface)",
              boxShadow: "0 -6px 36px rgba(0, 0, 0, 0.14)",
              paddingBottom: "max(28px, env(safe-area-inset-bottom))",
            }}
          >
            {/* Mobile grab handle */}
            <div
              aria-hidden="true"
              className="mx-auto mb-4 h-1 w-10 rounded-full sm:hidden"
              style={{ backgroundColor: "var(--pm-border-strong)" }}
            />

            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="payme-details-title"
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

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="sheet-upi-id"
                  className="mb-1.5 block text-[13px] font-semibold"
                  style={{ color: "var(--pm-ink)" }}
                >
                  UPI ID
                </label>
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
                  value={upiInput}
                  aria-invalid={Boolean(error)}
                  onChange={(e) => {
                    setUpiInput(e.target.value);
                    if (error) setError(null);
                  }}
                  className="payme-field h-[54px] w-full rounded-[24px] px-5 text-[15.5px] font-medium"
                />
                {error && (
                  <p
                    role="alert"
                    className="mt-1.5 px-2 text-[12.5px] font-medium"
                    style={{ color: "var(--pm-danger)" }}
                  >
                    {error}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="sheet-payee"
                    className="text-[13px] font-semibold"
                    style={{ color: "var(--pm-ink)" }}
                  >
                    Payee name
                  </label>
                  <span
                    className="text-[11.5px]"
                    style={{ color: "var(--pm-ink-muted)" }}
                  >
                    Optional
                  </span>
                </div>
                <input
                  id="sheet-payee"
                  type="text"
                  maxLength={MAX_PAYEE_NAME_LENGTH}
                  placeholder="Your name or business"
                  value={payeeInput}
                  onChange={(e) => {
                    setPayeeInput(e.target.value);
                    if (payeeError) setPayeeError(null);
                  }}
                  className="payme-field h-[52px] w-full rounded-[24px] px-5 text-[15px]"
                />
                {payeeError && (
                  <p
                    role="alert"
                    className="mt-1.5 px-2 text-[12.5px] font-medium"
                    style={{ color: "var(--pm-danger)" }}
                  >
                    {payeeError}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="sheet-note"
                    className="text-[13px] font-semibold"
                    style={{ color: "var(--pm-ink)" }}
                  >
                    Payment note
                  </label>
                  <span
                    className="text-[11.5px]"
                    style={{ color: "var(--pm-ink-muted)" }}
                  >
                    Optional
                  </span>
                </div>
                <input
                  id="sheet-note"
                  type="text"
                  maxLength={MAX_NOTE_LENGTH}
                  placeholder="Coffee, dinner split, invoice..."
                  value={noteInput}
                  onChange={(e) => {
                    setNoteInput(e.target.value);
                    if (noteError) setNoteError(null);
                  }}
                  className="payme-field h-[52px] w-full rounded-[24px] px-5 text-[15px]"
                />
                {noteError && (
                  <p
                    role="alert"
                    className="mt-1.5 px-2 text-[12.5px] font-medium"
                    style={{ color: "var(--pm-danger)" }}
                  >
                    {noteError}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="payme-btn-primary payme-focus mt-6 flex h-[54px] w-full cursor-pointer items-center justify-center rounded-full px-6 text-[15.5px] font-bold"
            >
              {submitLabel}
            </button>
          </motion.form>
        </div>
  );
}
