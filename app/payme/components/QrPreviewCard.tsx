"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Copy,
  Download,
  Loader2,
  Share,
} from "lucide-react";
import type { PayMeeRecord } from "../lib/types";
import {
  copyTextToClipboard,
  downloadBlob,
  getQrFilename,
  renderQrCardPngBlob,
  shareQrCard,
} from "../lib/qrExport";
import { formatInrDisplay, formatRecordTimestamp } from "../lib/upi";
import { ConfirmCompletedDialog } from "./ConfirmCompletedDialog";
import { QrCodeSvg } from "./QrCodeSvg";

interface QrPreviewCardProps {
  record: PayMeeRecord;
  isFromHistory: boolean;
  isConfirmedCompleted: boolean;
  onConfirmCompleted: (record: PayMeeRecord) => void;
  onBack: () => void;
  onGenerateAnother: () => void;
  onToast: (message: string) => void;
}

export function QrPreviewCard({
  record,
  isFromHistory,
  isConfirmedCompleted,
  onConfirmCompleted,
  onBack,
  onGenerateAnother,
  onToast,
}: QrPreviewCardProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [copiedUri, setCopiedUri] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [showPayload, setShowPayload] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !confirmOpen) {
        onBack();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onBack, confirmOpen]);

  const handleCopyUpi = async () => {
    const ok = await copyTextToClipboard(record.upiId);
    if (ok) {
      setCopiedId(true);
      onToast("UPI ID copied to clipboard");
      window.setTimeout(() => setCopiedId(false), 1800);
    } else {
      onToast("Could not copy UPI ID");
    }
  };

  const handleCopyUri = async () => {
    const ok = await copyTextToClipboard(record.uri);
    if (ok) {
      setCopiedUri(true);
      onToast("UPI URI copied");
      window.setTimeout(() => setCopiedUri(false), 1800);
    } else {
      onToast("Could not copy URI");
    }
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const blob = await renderQrCardPngBlob(record);
      downloadBlob(blob, getQrFilename(record));
      onToast("QR card downloaded as PNG");
    } catch {
      onToast("Could not generate PNG image");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    setIsSharing(true);
    try {
      const outcome = await shareQrCard(record);
      if (outcome === "shared") {
        onToast("Shared QR card");
      } else if (outcome === "downloaded") {
        onToast("Share unavailable — PNG downloaded");
      } else if (outcome === "failed") {
        onToast("Could not share QR card");
      }
    } finally {
      setIsSharing(false);
    }
  };

  const amountLabel = formatInrDisplay(record.amount);

  return (
    <motion.section
      aria-label="Generated UPI payment QR code"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="flex min-h-dvh w-full flex-col px-6 pb-8 pt-4 sm:pt-5"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label={isFromHistory ? "Back to History" : "Back"}
          className="payme-focus -ml-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors"
          style={{ color: "var(--pm-ink)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "var(--pm-chip)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          <ChevronLeft className="h-7 w-7" strokeWidth={2.2} />
        </button>

        <span
          className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11.5px] font-semibold"
          style={
            isConfirmedCompleted
              ? {
                  backgroundColor: "var(--pm-accent-soft)",
                  borderColor: "var(--pm-accent-border)",
                  color: "var(--pm-accent)",
                }
              : {
                  backgroundColor: "var(--pm-glass-chip)",
                  borderColor: "var(--pm-glass-border)",
                  color: "var(--pm-ink-secondary)",
                }
          }
        >
          {isConfirmedCompleted ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.3} />
              <span>Completed · Saved</span>
            </>
          ) : (
            <span>QR Generated</span>
          )}
        </span>
      </div>

      {/* Crisp Pure-White QR Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.84 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 310,
          damping: 22,
          mass: 0.85,
        }}
        className="mx-auto mt-3 w-full max-w-[244px] rounded-[28px] bg-white p-5 sm:mt-5 sm:max-w-[268px] sm:p-6"
        style={{ boxShadow: "var(--pm-shadow-qr)" }}
      >
        <div className="payme-qr-svg aspect-square w-full overflow-hidden bg-white">
          <QrCodeSvg
            value={record.uri}
            label={`UPI payment QR code for ${amountLabel} to ${record.upiId}`}
            quietModules={1}
            className="block h-full w-full"
          />
        </div>
      </motion.div>

      {/* Details & Actions */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.34,
          delay: 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mt-5 flex flex-1 flex-col items-center text-center sm:mt-6"
      >
        <p
          className="payme-display text-[42px] font-extrabold leading-none tracking-[-0.03em] tabular-nums sm:text-[46px]"
          style={{ color: "var(--pm-ink)" }}
        >
          {amountLabel}
        </p>

        <p
          className="mt-1.5 break-all text-[15.5px] font-semibold"
          style={{ color: "var(--pm-ink-muted)" }}
        >
          {record.upiId}
        </p>

        {/* Honest Status Line */}
        <div
          className="mt-2.5 inline-flex max-w-full items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium whitespace-nowrap"
          style={
            isConfirmedCompleted
              ? {
                  backgroundColor: "var(--pm-accent-soft)",
                  borderColor: "var(--pm-accent-border)",
                  color: "var(--pm-accent)",
                }
              : {
                  backgroundColor: "var(--pm-amber-bg)",
                  borderColor: "var(--pm-amber-border)",
                  color: "var(--pm-amber-text)",
                }
          }
        >
          {isConfirmedCompleted ? (
            <>
              <Check className="h-3 w-3 shrink-0" strokeWidth={2.6} />
              <span>Marked completed by you · Not bank-verified</span>
            </>
          ) : (
            <>
              <AlertCircle className="h-3 w-3 shrink-0" />
              <span>Not verified · Confirm after payment completes</span>
            </>
          )}
        </div>

        {/* Share / Copy ID / PNG */}
        <div className="mt-5 grid w-full max-w-[348px] grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleShare}
            disabled={isSharing}
            className="payme-btn-outline payme-focus flex h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-bold disabled:opacity-60"
          >
            {isSharing ? (
              <Loader2 className="h-[16px] w-[16px] animate-spin" />
            ) : (
              <Share className="h-[16px] w-[16px] shrink-0" strokeWidth={2.2} />
            )}
            <span>Share</span>
          </button>

          <button
            type="button"
            onClick={handleCopyUpi}
            className="payme-btn-outline payme-focus flex h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-bold"
          >
            {copiedId ? (
              <Check className="h-[16px] w-[16px] shrink-0" strokeWidth={2.5} />
            ) : (
              <Copy className="h-[16px] w-[16px] shrink-0" strokeWidth={2.2} />
            )}
            <span className="whitespace-nowrap">
              {copiedId ? "Copied" : "Copy ID"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="payme-btn-outline payme-focus flex h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-bold disabled:opacity-60"
          >
            {isDownloading ? (
              <Loader2 className="h-[16px] w-[16px] animate-spin" />
            ) : (
              <Download className="h-[16px] w-[16px] shrink-0" strokeWidth={2.2} />
            )}
            <span>PNG</span>
          </button>
        </div>

        {/* Manual Completed Action — ONLY saves to History when user confirms */}
        {isConfirmedCompleted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 460, damping: 24 }}
            className="mt-4 flex h-[52px] w-full max-w-[348px] items-center justify-center gap-2 rounded-full border text-[15px] font-semibold"
            style={{
              backgroundColor: "var(--pm-accent-soft)",
              borderColor: "var(--pm-accent-border)",
              color: "var(--pm-accent)",
            }}
          >
            <CheckCircle2 className="h-[19px] w-[19px]" strokeWidth={2.3} />
            <span>Saved to History</span>
          </motion.div>
        ) : (
          <motion.button
            type="button"
            whileTap={{ scale: 0.965 }}
            transition={{ type: "spring", stiffness: 520, damping: 28 }}
            onClick={() => setConfirmOpen(true)}
            className="payme-btn-primary payme-focus mt-4 flex h-[52px] w-full max-w-[348px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold tracking-[-0.01em]"
          >
            <CheckCircle2 className="h-[19px] w-[19px]" strokeWidth={2.2} />
            <span>Mark as Completed</span>
          </motion.button>
        )}

        {/* Generate Another (frosted secondary pill) */}
        <button
          type="button"
          onClick={onGenerateAnother}
          className="payme-btn-secondary payme-focus mt-2.5 flex h-[48px] w-full max-w-[348px] cursor-pointer items-center justify-center rounded-full px-6 text-[14.5px] font-semibold"
        >
          Generate Another
        </button>

        {/* Expandable UPI Payload Verification */}
        <div className="mt-4 w-full max-w-[348px]">
          <button
            type="button"
            aria-expanded={showPayload}
            onClick={() => setShowPayload((prev) => !prev)}
            className="payme-focus inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[12px] font-medium"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            <span>UPI payment details</span>
            <ChevronDown
              className="h-3.5 w-3.5 transition-transform duration-200"
              style={{
                transform: showPayload ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          </button>

          <AnimatePresence initial={false}>
            {showPayload && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  className="mt-2 rounded-[20px] p-4 text-left"
                  style={{
                    backgroundColor: "var(--pm-field)",
                    border: "1px solid var(--pm-border)",
                  }}
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.04em]"
                      style={{ color: "var(--pm-ink-muted)" }}
                    >
                      Encoded URI
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyUri}
                      className="payme-focus cursor-pointer text-[11.5px] font-semibold"
                      style={{ color: "var(--pm-accent)" }}
                    >
                      {copiedUri ? "Copied URI" : "Copy URI"}
                    </button>
                  </div>
                  <p
                    className="break-all font-mono text-[11.5px] leading-[1.45]"
                    style={{ color: "var(--pm-ink-secondary)" }}
                  >
                    {record.uri}
                  </p>
                  <p
                    className="mt-2 text-[11px]"
                    style={{ color: "var(--pm-ink-muted)" }}
                  >
                    {isConfirmedCompleted && record.confirmedAt
                      ? `Confirmed ${formatRecordTimestamp(record.confirmedAt)}`
                      : `Generated ${formatRecordTimestamp(record.createdAt)}`}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <ConfirmCompletedDialog
        open={confirmOpen}
        amount={record.amount}
        upiId={record.upiId}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          onConfirmCompleted(record);
        }}
      />
    </motion.section>
  );
}
