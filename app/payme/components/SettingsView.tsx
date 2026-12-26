"use client";

import { type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  ExternalLink,
  Monitor,
  Moon,
  ShieldCheck,
  Sun,
} from "lucide-react";
import type { ThemePreference } from "../lib/types";
import {
  MAX_PAYEE_NAME_LENGTH,
  sanitizeOptionalField,
  validateUpiId,
} from "../lib/upi";

interface SettingsViewProps {
  defaultUpiId: string;
  defaultPayeeName: string;
  themePreference: ThemePreference;
  onSaveDefaults: (upiId: string, payeeName: string) => void;
  onChangeTheme: (next: ThemePreference) => void;
  onToast: (message: string) => void;
}

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
  icon: typeof Monitor;
}[] = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

const PRIVACY_POINTS = [
  "Runs completely inside your browser — QR codes are generated locally with zero external APIs.",
  "Your default UPI ID, history, and theme stay solely on this device in browser storage.",
  "Never asks for UPI PINs, OTPs, bank passwords, SMS, contacts, or account credentials.",
  "Generates standard NPCI UPI payment URIs without modifying or redirecting recipients.",
  "Creating a QR does not verify payment. Always confirm receipt in your UPI app or bank.",
];

export function SettingsView({
  defaultUpiId,
  defaultPayeeName,
  themePreference,
  onSaveDefaults,
  onChangeTheme,
  onToast,
}: SettingsViewProps) {
  const [upiInput, setUpiInput] = useState(defaultUpiId);
  const [payeeInput, setPayeeInput] = useState(defaultPayeeName);
  const [upiError, setUpiError] = useState<string | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    setUpiInput(defaultUpiId);
  }, [defaultUpiId]);

  useEffect(() => {
    setPayeeInput(defaultPayeeName);
  }, [defaultPayeeName]);

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    const trimmedUpi = upiInput.trim();
    if (trimmedUpi) {
      const error = validateUpiId(trimmedUpi);
      if (error) {
        setUpiError(error);
        return;
      }
    }
    setUpiError(null);
    const cleanPayee = sanitizeOptionalField(payeeInput, MAX_PAYEE_NAME_LENGTH);
    onSaveDefaults(trimmedUpi, cleanPayee);
    setSavedFlag(true);
    onToast("Defaults saved on this device");
    window.setTimeout(() => setSavedFlag(false), 1800);
  };

  return (
    <motion.section
      aria-label="PayMee settings and information"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4"
    >
      <div className="px-1">
        <h2
          className="payme-display text-[22px] font-bold tracking-[-0.025em]"
          style={{ color: "var(--pm-ink)" }}
        >
          Settings
        </h2>
      </div>

      {/* Default Payment Identity */}
      <form onSubmit={handleSave} noValidate className="payme-card p-5 sm:p-6">
        <h3
          className="payme-display text-[16px] font-semibold tracking-[-0.015em]"
          style={{ color: "var(--pm-ink)" }}
        >
          Default Details
        </h3>
        <p
          className="mt-1 text-[13px] leading-[1.45]"
          style={{ color: "var(--pm-ink-muted)" }}
        >
          Pre-filled automatically when you open PayMee. Stored only in this
          browser.
        </p>

        <div className="mt-4 space-y-3.5">
          <div>
            <label
              htmlFor="payme-default-upi"
              className="mb-1.5 block text-[13px] font-semibold"
              style={{ color: "var(--pm-ink)" }}
            >
              Default UPI ID
            </label>
            <input
              id="payme-default-upi"
              type="text"
              inputMode="email"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="name@upi"
              value={upiInput}
              aria-invalid={Boolean(upiError)}
              onChange={(e) => {
                setUpiInput(e.target.value);
                if (upiError) setUpiError(null);
              }}
              className="payme-field h-[46px] w-full rounded-[14px] px-4 text-[14.5px] font-medium"
            />
            {upiError && (
              <p
                role="alert"
                className="mt-1.5 text-[12.5px] font-medium"
                style={{ color: "var(--pm-danger)" }}
              >
                {upiError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="payme-default-payee"
              className="mb-1.5 block text-[13px] font-semibold"
              style={{ color: "var(--pm-ink)" }}
            >
              Default payee name
            </label>
            <input
              id="payme-default-payee"
              type="text"
              maxLength={MAX_PAYEE_NAME_LENGTH}
              placeholder="Your name or business"
              value={payeeInput}
              onChange={(e) => setPayeeInput(e.target.value)}
              className="payme-field h-[46px] w-full rounded-[14px] px-4 text-[14.5px]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="payme-btn-primary payme-focus mt-5 inline-flex h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-5 text-[14px] font-semibold"
        >
          {savedFlag && <Check className="h-4 w-4" strokeWidth={2.5} />}
          <span>{savedFlag ? "Saved" : "Save Defaults"}</span>
        </button>
      </form>

      {/* Appearance Selector */}
      <div className="payme-card p-5 sm:p-6">
        <h3
          className="payme-display text-[16px] font-semibold tracking-[-0.015em]"
          style={{ color: "var(--pm-ink)" }}
        >
          Appearance
        </h3>
        <div
          className="mt-3.5 grid grid-cols-3 gap-1.5 rounded-[16px] p-1"
          style={{
            backgroundColor: "var(--pm-surface-subtle)",
            border: "1px solid var(--pm-border)",
          }}
          role="radiogroup"
          aria-label="Color theme"
        >
          {THEME_OPTIONS.map((option) => {
            const Icon = option.icon;
            const selected = themePreference === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChangeTheme(option.value)}
                className="payme-focus relative flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-[12px] px-2 text-[13px] font-semibold transition-all duration-150"
                style={{
                  backgroundColor: selected ? "var(--pm-surface)" : "transparent",
                  color: selected ? "var(--pm-ink)" : "var(--pm-ink-muted)",
                  boxShadow: selected
                    ? "0 1px 3px rgba(17, 24, 39, 0.08)"
                    : "none",
                }}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Privacy & Accuracy */}
      <div className="payme-card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <ShieldCheck
            className="h-[18px] w-[18px] shrink-0"
            style={{ color: "var(--pm-accent-text)" }}
          />
          <h3
            className="payme-display text-[16px] font-semibold tracking-[-0.015em]"
            style={{ color: "var(--pm-ink)" }}
          >
            Privacy & Security
          </h3>
        </div>
        <ul className="mt-3.5 space-y-2.5">
          {PRIVACY_POINTS.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-[13.5px] leading-[1.48]"
              style={{ color: "var(--pm-ink-secondary)" }}
            >
              <span
                aria-hidden="true"
                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: "var(--pm-mint)" }}
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* About PayMee */}
      <div className="payme-card p-5 sm:p-6">
        <div className="flex items-center gap-3.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/payme/logo-192.png"
            alt="PayMee logo"
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-[14px] border border-black/8 object-cover"
          />
          <div className="min-w-0">
            <h3
              className="payme-display text-[16.5px] font-bold tracking-[-0.02em]"
              style={{ color: "var(--pm-ink)" }}
            >
              PayMee
            </h3>
            <p
              className="text-[12.5px]"
              style={{ color: "var(--pm-ink-muted)" }}
            >
              Version 1.0.0 · Web utility
            </p>
          </div>
        </div>
        <p
          className="mt-3.5 text-[13.5px] leading-[1.52]"
          style={{ color: "var(--pm-ink-secondary)" }}
        >
          Designed and developed by Aryan Chaudhary under Doctor Codiey (Jaipur,
          Rajasthan, India). Recreated for the web from the PayMee Android app
          with a focus on speed, clarity, and privacy.
        </p>
        <div className="mt-4">
          <Link
            href="/"
            className="payme-focus inline-flex items-center gap-1.5 rounded-full text-[13px] font-semibold"
            style={{ color: "var(--pm-accent-text)" }}
          >
            <span>Back to portfolio</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
