"use client";

import { type FormEvent, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronRight, ExternalLink, Pencil } from "lucide-react";
import { validateUpiId } from "../lib/upi";

interface ProfileViewProps {
  upiId: string;
  onSaveProfile: (upiId: string) => void;
  onToast: (message: string) => void;
}

type ProfileSubpage = "root" | "about" | "privacy";

const PRIVACY_BULLETS = [
  "PayMee works locally inside your browser with zero external QR APIs.",
  "We do not collect, store, or upload any personal information.",
  "We never access your bank account.",
  "We never ask for or access your UPI PIN, OTP, or bank passwords.",
  "We never access your SMS, contacts, files, or location.",
  "Your UPI ID and manually confirmed payment history remain only on this device.",
  "Generated QR codes follow the standard UPI payment URI format.",
  "Only payments you manually mark as completed are saved to history — PayMee does not auto-verify payments.",
  "Clearing browser site data removes all locally stored history and preferences.",
];

export function ProfileView({
  upiId,
  onSaveProfile,
  onToast,
}: ProfileViewProps) {
  const [subpage, setSubpage] = useState<ProfileSubpage>("root");
  const [isEditing, setIsEditing] = useState(false);
  const [upiInput, setUpiInput] = useState(upiId);
  const [error, setError] = useState<string | null>(null);

  const handleSave = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = upiInput.trim();
    const validationError = validateUpiId(trimmed);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onSaveProfile(trimmed);
    setIsEditing(false);
    onToast("UPI ID updated");
  };

  return (
    <AnimatePresence mode="wait">
      {subpage === "about" && (
        <motion.section
          key="profile-about"
          aria-label="About PayMee"
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 18 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[calc(100dvh-108px)] w-full flex-col px-6 pb-8 pt-5"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSubpage("root")}
              aria-label="Back to Profile"
              className="payme-focus -ml-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
              style={{ color: "var(--pm-ink)" }}
            >
              <ArrowLeft className="h-6 w-6" strokeWidth={2.2} />
            </button>
            <h1
              className="payme-display text-[28px] font-extrabold tracking-[-0.025em]"
              style={{ color: "var(--pm-ink)" }}
            >
              About PayMee
            </h1>
          </div>

          <div
            className="payme-card mt-6 p-6"
            style={{ borderRadius: "28px" }}
          >
            <div className="mb-5 flex items-center gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/payme/logo-192.png"
                alt="PayMee logo"
                width={52}
                height={52}
                className="h-[52px] w-[52px] rounded-[15px] object-cover"
              />
              <div>
                <p
                  className="payme-display text-[20px] font-extrabold tracking-[-0.02em]"
                  style={{ color: "var(--pm-ink)" }}
                >
                  PayMee
                </p>
                <p
                  className="text-[13px]"
                  style={{ color: "var(--pm-ink-muted)" }}
                >
                  Premium UPI QR payments
                </p>
              </div>
            </div>

            <div
              className="space-y-4 text-[15.5px] leading-[1.6]"
              style={{ color: "var(--pm-ink)" }}
            >
              <p>PayMee was designed and developed by Aryan Chaudhary.</p>
              <p>
                It is built under Doctor Codiey, a software company founded by
                Aryan Chaudhary.
              </p>
              <p>
                Doctor Codiey was established on 8 August 2025 in Jaipur,
                Rajasthan, India.
              </p>
              <p>
                Our mission is to build simple, fast and beautifully designed
                software with a strong focus on user experience, privacy and
                performance.
              </p>
            </div>

            <div className="mt-6">
              <Link
                href="/"
                className="payme-focus inline-flex items-center gap-1.5 rounded-full text-[14px] font-semibold"
                style={{ color: "var(--pm-accent)" }}
              >
                <span>Visit portfolio</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.section>
      )}

      {subpage === "privacy" && (
        <motion.section
          key="profile-privacy"
          aria-label="Privacy Policy"
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 18 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[calc(100dvh-108px)] w-full flex-col px-6 pb-8 pt-5"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSubpage("root")}
              aria-label="Back to Profile"
              className="payme-focus -ml-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
              style={{ color: "var(--pm-ink)" }}
            >
              <ArrowLeft className="h-6 w-6" strokeWidth={2.2} />
            </button>
            <h1
              className="payme-display text-[28px] font-extrabold tracking-[-0.025em]"
              style={{ color: "var(--pm-ink)" }}
            >
              Privacy Policy
            </h1>
          </div>

          <div
            className="payme-card mt-6 p-6"
            style={{ borderRadius: "28px" }}
          >
            <ul className="space-y-3">
              {PRIVACY_BULLETS.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[15px] leading-[1.5]"
                  style={{ color: "var(--pm-ink)" }}
                >
                  <span
                    aria-hidden="true"
                    className="font-bold"
                    style={{ color: "var(--pm-accent)" }}
                  >
                    •
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>
      )}

      {subpage === "root" && (
        <motion.section
          key="profile-root"
          aria-label="Profile and information"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-h-[calc(100dvh-108px)] w-full flex-col px-6 pb-8 pt-6"
        >
          <h1
            className="payme-display text-[28px] font-extrabold tracking-[-0.025em]"
            style={{ color: "var(--pm-ink)" }}
          >
            Profile
          </h1>

          {/* Your UPI ID Card */}
          <div
            className="payme-card mt-6 p-6"
            style={{ borderRadius: "28px" }}
          >
            <h2
              className="payme-display text-[17px] font-semibold tracking-[-0.01em]"
              style={{ color: "var(--pm-ink)" }}
            >
              Your UPI ID
            </h2>

            <AnimatePresence mode="wait" initial={false}>
              {isEditing ? (
                <motion.form
                  key="editing"
                  onSubmit={handleSave}
                  noValidate
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="mt-4 space-y-3"
                >
                  <div>
                    <input
                      type="text"
                      inputMode="email"
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder="yourname@upi"
                      aria-label="UPI ID"
                      value={upiInput}
                      aria-invalid={Boolean(error)}
                      onChange={(e) => {
                        setUpiInput(e.target.value);
                        if (error) setError(null);
                      }}
                      className="payme-field h-[52px] w-full rounded-[24px] px-5 text-[15.5px] font-medium"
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

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setError(null);
                        setUpiInput(upiId);
                      }}
                      className="payme-focus cursor-pointer rounded-full px-4 py-2 text-[14px] font-semibold"
                      style={{ color: "var(--pm-ink-muted)" }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="payme-btn-primary payme-focus h-[42px] cursor-pointer rounded-full px-6 text-[14.5px] font-bold"
                    >
                      Save
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="viewing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="mt-3 flex items-center justify-between gap-3"
                >
                  <p
                    className="min-w-0 truncate text-[17px] font-semibold"
                    style={{
                      color: upiId ? "var(--pm-ink)" : "var(--pm-ink-muted)",
                    }}
                  >
                    {upiId || "Not Set"}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setUpiInput(upiId);
                      setError(null);
                      setIsEditing(true);
                    }}
                    aria-label="Edit UPI ID"
                    className="payme-focus flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
                    style={{ color: "var(--pm-accent)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "var(--pm-accent-soft)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <Pencil className="h-[20px] w-[20px]" strokeWidth={2.3} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p
            className="mt-8 px-2 text-[16px] font-semibold"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            More
          </p>

          <div className="mt-3 space-y-1">
            <button
              type="button"
              onClick={() => setSubpage("about")}
              className="payme-focus flex h-[56px] w-full cursor-pointer items-center justify-between rounded-[18px] px-3 text-left transition-all duration-150 active:scale-[0.985]"
              style={{ color: "var(--pm-ink)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--pm-chip)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <span className="text-[16.5px] font-medium">About</span>
              <ChevronRight
                className="h-5 w-5"
                style={{ color: "var(--pm-ink-muted)" }}
              />
            </button>

            <button
              type="button"
              onClick={() => setSubpage("privacy")}
              className="payme-focus flex h-[56px] w-full cursor-pointer items-center justify-between rounded-[18px] px-3 text-left transition-all duration-150 active:scale-[0.985]"
              style={{ color: "var(--pm-ink)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--pm-chip)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <span className="text-[16.5px] font-medium">Privacy Policy</span>
              <ChevronRight
                className="h-5 w-5"
                style={{ color: "var(--pm-ink-muted)" }}
              />
            </button>
          </div>

          <p
            className="mt-10 text-center text-[14px] font-medium"
            style={{ color: "var(--pm-ink-muted)", opacity: 0.7 }}
          >
            Version 1.0.0
          </p>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
