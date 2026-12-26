"use client";

import { type FormEvent, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, QrCode, ShieldCheck } from "lucide-react";
import type { UpiDraft } from "../lib/types";
import {
  isValidUpiId,
  MAX_NOTE_LENGTH,
  MAX_PAYEE_NAME_LENGTH,
  parseAmountValue,
  sanitizeAmountInput,
  STANDARD_UPI_SOFT_LIMIT,
  validateAmount,
  validateNote,
  validatePayeeName,
  validateUpiId,
} from "../lib/upi";

const QUICK_AMOUNTS = ["100", "500", "1000", "2000"] as const;

interface GenerateFormProps {
  draft: UpiDraft;
  onChange: (next: UpiDraft) => void;
  onGenerate: (draft: UpiDraft) => Promise<void> | void;
  isGenerating: boolean;
}

interface FieldErrors {
  upiId?: string | null;
  amount?: string | null;
  payeeName?: string | null;
  note?: string | null;
}

export function GenerateForm({
  draft,
  onChange,
  onGenerate,
  isGenerating,
}: GenerateFormProps) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<{ upiId?: boolean; amount?: boolean }>({});
  const upiInputRef = useRef<HTMLInputElement>(null);
  const amountInputRef = useRef<HTMLInputElement>(null);

  const upiLooksValid = draft.upiId.trim().length > 0 && isValidUpiId(draft.upiId);
  const parsedAmount = parseAmountValue(draft.amount);
  const exceedsSoftLimit =
    Number.isFinite(parsedAmount) &&
    parsedAmount > STANDARD_UPI_SOFT_LIMIT &&
    !errors.amount;

  const updateField = <K extends keyof UpiDraft>(key: K, value: UpiDraft[K]) => {
    const nextValue = key === "amount" ? sanitizeAmountInput(value) : value;
    onChange({ ...draft, [key]: nextValue });
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: null }));
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const upiError = validateUpiId(draft.upiId);
    const amountError = validateAmount(draft.amount);
    const payeeError = validatePayeeName(draft.payeeName);
    const noteError = validateNote(draft.note);

    setTouched({ upiId: true, amount: true });
    setErrors({
      upiId: upiError,
      amount: amountError,
      payeeName: payeeError,
      note: noteError,
    });

    if (upiError) {
      upiInputRef.current?.focus();
      return;
    }
    if (amountError) {
      amountInputRef.current?.focus();
      return;
    }
    if (payeeError || noteError) {
      return;
    }

    await onGenerate(draft);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.985 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="payme-card p-5 sm:p-7"
    >
      {/* Hero Amount Block */}
      <div className="mb-4 text-center sm:mb-6">
        <label
          htmlFor="payme-amount"
          className="block text-[11.5px] font-medium uppercase tracking-[0.06em] sm:text-[12px]"
          style={{ color: "var(--pm-ink-muted)" }}
        >
          Amount (INR)
        </label>

        <div className="mt-1.5 flex items-center justify-center gap-0.5 sm:mt-2">
          <span
            aria-hidden="true"
            className="payme-display select-none text-[36px] font-bold leading-none tracking-[-0.03em] sm:text-[44px]"
            style={{
              color: draft.amount ? "var(--pm-ink)" : "var(--pm-ink-muted)",
              opacity: draft.amount ? 1 : 0.45,
            }}
          >
            ₹
          </span>
          <input
            ref={amountInputRef}
            id="payme-amount"
            name="amount"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0"
            value={draft.amount}
            aria-invalid={Boolean(errors.amount)}
            aria-describedby={
              errors.amount
                ? "payme-amount-error"
                : exceedsSoftLimit
                  ? "payme-amount-hint"
                  : undefined
            }
            onChange={(e) => updateField("amount", e.target.value)}
            onBlur={() => {
              setTouched((prev) => ({ ...prev, amount: true }));
              if (draft.amount.trim()) {
                setErrors((prev) => ({
                  ...prev,
                  amount: validateAmount(draft.amount),
                }));
              }
            }}
            className="payme-display payme-focus w-auto max-w-[270px] rounded-xl bg-transparent px-0 py-0.5 text-center text-[clamp(2.35rem,10vw,3.3rem)] font-bold leading-none tracking-[-0.04em] tabular-nums sm:max-w-[330px]"
            style={{
              color: "var(--pm-ink)",
              width: `${Math.max((draft.amount || "0").length, 1) * 0.61 + 0.14}em`,
              minWidth: "0.78em",
            }}
          />
        </div>

        {/* Validation error or soft limit note */}
        <div className="mt-1 min-h-[18px] sm:mt-1.5 sm:min-h-[20px]">
          {errors.amount ? (
            <p
              id="payme-amount-error"
              role="alert"
              className="text-[12px] font-medium sm:text-[12.5px]"
              style={{ color: "var(--pm-danger)" }}
            >
              {errors.amount}
            </p>
          ) : exceedsSoftLimit ? (
            <p
              id="payme-amount-hint"
              className="text-[11.5px] font-medium sm:text-[12px]"
              style={{ color: "var(--pm-amber-text)" }}
            >
              Most UPI apps cap single payments at ₹1,00,000.
            </p>
          ) : null}
        </div>

        {/* Subtle quick amounts */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 sm:mt-2.5 sm:gap-2">
          {QUICK_AMOUNTS.map((preset) => {
            const isActive = draft.amount === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => updateField("amount", preset)}
                className="payme-focus min-h-[30px] cursor-pointer rounded-full border px-3 text-[12px] font-semibold tabular-nums transition-all duration-150 active:scale-95 sm:min-h-[32px] sm:text-[12.5px]"
                style={{
                  backgroundColor: isActive
                    ? "var(--pm-accent-soft)"
                    : "var(--pm-surface-subtle)",
                  borderColor: isActive
                    ? "var(--pm-mint)"
                    : "var(--pm-border)",
                  color: isActive ? "var(--pm-accent-text)" : "var(--pm-ink-secondary)",
                }}
              >
                ₹{Number(preset).toLocaleString("en-IN")}
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div
        className="mb-4 h-px w-full sm:mb-5"
        style={{ backgroundColor: "var(--pm-border)" }}
      />

      {/* Input fields */}
      <div className="space-y-3 sm:space-y-4">
        {/* UPI ID */}
        <div>
          <div className="mb-1 flex items-center justify-between sm:mb-1.5">
            <label
              htmlFor="payme-upi"
              className="text-[13px] font-semibold tracking-[-0.01em]"
              style={{ color: "var(--pm-ink)" }}
            >
              UPI ID
            </label>
            <span
              className="text-[11.5px] font-medium"
              style={{ color: "var(--pm-ink-muted)" }}
            >
              Required
            </span>
          </div>
          <div className="relative">
            <input
              ref={upiInputRef}
              id="payme-upi"
              name="upiId"
              type="text"
              inputMode="email"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="name@okaxis or name@upi"
              value={draft.upiId}
              aria-invalid={Boolean(errors.upiId)}
              aria-describedby={errors.upiId ? "payme-upi-error" : undefined}
              onChange={(e) => updateField("upiId", e.target.value)}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, upiId: true }));
                if (draft.upiId.trim()) {
                  setErrors((prev) => ({
                    ...prev,
                    upiId: validateUpiId(draft.upiId),
                  }));
                }
              }}
              className="payme-field h-[44px] w-full rounded-[14px] px-3.5 pr-10 text-[15px] font-medium sm:h-[48px] sm:px-4"
            />
            {upiLooksValid && !errors.upiId && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--pm-accent-soft)",
                  color: "var(--pm-accent-text)",
                }}
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            )}
          </div>
          {(errors.upiId || (touched.upiId && !draft.upiId.trim())) && errors.upiId && (
            <p
              id="payme-upi-error"
              role="alert"
              className="mt-1 text-[12px] font-medium sm:mt-1.5 sm:text-[12.5px]"
              style={{ color: "var(--pm-danger)" }}
            >
              {errors.upiId}
            </p>
          )}
        </div>

        {/* Payee name */}
        <div>
          <div className="mb-1 flex items-center justify-between sm:mb-1.5">
            <label
              htmlFor="payme-payee"
              className="text-[13px] font-semibold tracking-[-0.01em]"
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
            id="payme-payee"
            name="payeeName"
            type="text"
            autoComplete="name"
            maxLength={MAX_PAYEE_NAME_LENGTH}
            placeholder="Your name or business"
            value={draft.payeeName}
            aria-invalid={Boolean(errors.payeeName)}
            aria-describedby={errors.payeeName ? "payme-payee-error" : undefined}
            onChange={(e) => updateField("payeeName", e.target.value)}
            className="payme-field h-[42px] w-full rounded-[14px] px-3.5 text-[15px] sm:h-[46px] sm:px-4"
          />
          {errors.payeeName && (
            <p
              id="payme-payee-error"
              role="alert"
              className="mt-1 text-[12px] font-medium sm:mt-1.5 sm:text-[12.5px]"
              style={{ color: "var(--pm-danger)" }}
            >
              {errors.payeeName}
            </p>
          )}
        </div>

        {/* Payment note */}
        <div>
          <div className="mb-1 flex items-center justify-between sm:mb-1.5">
            <label
              htmlFor="payme-note"
              className="text-[13px] font-semibold tracking-[-0.01em]"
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
            id="payme-note"
            name="note"
            type="text"
            autoComplete="off"
            maxLength={MAX_NOTE_LENGTH}
            placeholder="Invoice #42, dinner split, coffee..."
            value={draft.note}
            aria-invalid={Boolean(errors.note)}
            aria-describedby={errors.note ? "payme-note-error" : undefined}
            onChange={(e) => updateField("note", e.target.value)}
            className="payme-field h-[42px] w-full rounded-[14px] px-3.5 text-[15px] sm:h-[46px] sm:px-4"
          />
          {errors.note && (
            <p
              id="payme-note-error"
              role="alert"
              className="mt-1 text-[12px] font-medium sm:mt-1.5 sm:text-[12.5px]"
              style={{ color: "var(--pm-danger)" }}
            >
              {errors.note}
            </p>
          )}
        </div>
      </div>

      {/* Primary Generate CTA */}
      <button
        type="submit"
        disabled={isGenerating}
        className="payme-btn-primary payme-focus mt-5 flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold tracking-[-0.01em] sm:mt-6 sm:h-[52px] sm:text-[15.5px]"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-[18px] w-[18px] animate-spin" />
            <span>Generating…</span>
          </>
        ) : (
          <>
            <QrCode className="h-[18px] w-[18px]" strokeWidth={2.2} />
            <span>Generate QR</span>
          </>
        )}
      </button>

      {/* Honest trust caption */}
      <div
        className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11.5px] sm:mt-4 sm:text-[12px]"
        style={{ color: "var(--pm-ink-muted)" }}
      >
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
        <span>Generated locally. Never asks for UPI PIN or OTP.</span>
      </div>
    </motion.form>
  );
}
