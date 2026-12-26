"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  Download,
  Loader2,
  Plus,
  Share2,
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
import { QrCodeSvg } from "./QrCodeSvg";

interface QrPreviewCardProps {
  record: PayMeeRecord;
  isFromHistory: boolean;
  onBack: () => void;
  onGenerateAnother: () => void;
  onToast: (message: string) => void;
}

export function QrPreviewCard({
  record,
  isFromHistory,
  onBack,
  onGenerateAnother,
  onToast,
}: QrPreviewCardProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [copiedUri, setCopiedUri] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [showPayload, setShowPayload] = useState(false);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onBack();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onBack]);

  const handleCopyUpi = async () => {
    const ok = await copyTextToClipboard(record.upiId);
    if (ok) {
      setCopiedId(true);
      onToast("UPI ID copied");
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
        onToast("Share unavailable — PNG downloaded instead");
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
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.985 }}
      transition={{ type: "spring", stiffness: 360, damping: 30 }}
      className="payme-card p-5 sm:p-7"
    >
      {/* Top Bar: Back + Honest Status */}
      <div className="mb-3.5 flex items-center justify-between gap-2 sm:mb-5">
        <button
          type="button"
          onClick={onBack}
          className="payme-focus -ml-2 inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full px-2.5 text-[13.5px] font-medium transition-colors"
          style={{ color: "var(--pm-ink-secondary)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "var(--pm-surface-subtle)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{isFromHistory ? "History" : "Edit"}</span>
        </button>

        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <span
            className="inline-flex items-center rounded-full px-2.5 py-1 text-[11.5px] font-semibold"
            style={{
              backgroundColor: "var(--pm-accent-soft)",
              color: "var(--pm-accent-text)",
            }}
          >
            QR Generated
          </span>
        </div>
      </div>

      {/* Crisp White QR Frame (guaranteed high contrast in both light & dark modes) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 340,
          damping: 26,
          delay: 0.04,
        }}
        className="mx-auto w-full max-w-[208px] rounded-[22px] border border-black/8 bg-white p-3.5 sm:max-w-[272px] sm:rounded-[24px] sm:p-5"
        style={{ boxShadow: "var(--pm-shadow-qr)" }}
      >
        <div className="payme-qr-svg aspect-square w-full overflow-hidden rounded-[8px] bg-white">
          <QrCodeSvg
            value={record.uri}
            label={`UPI payment QR code for ${amountLabel} to ${record.upiId}`}
            quietModules={2}
            className="block h-full w-full"
          />
        </div>
      </motion.div>

      {/* Payment Summary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 text-center sm:mt-6"
      >
        <p
          className="payme-display text-[36px] font-bold leading-none tracking-[-0.04em] tabular-nums sm:text-[46px]"
          style={{ color: "var(--pm-ink)" }}
        >
          {amountLabel}
        </p>

        {record.payeeName && (
          <p
            className="mt-2 text-[15px] font-semibold tracking-[-0.01em] sm:mt-2.5 sm:text-[16px]"
            style={{ color: "var(--pm-ink)" }}
          >
            {record.payeeName}
          </p>
        )}

        <p
          className={`${record.payeeName ? "mt-0.5" : "mt-2 sm:mt-2.5"} break-all text-[13.5px] font-medium sm:text-[14px]`}
          style={{ color: "var(--pm-ink-muted)" }}
        >
          {record.upiId}
        </p>

        {record.note && (
          <p
            className="mx-auto mt-2.5 inline-flex max-w-full items-center rounded-full border px-3 py-1 text-[12px] font-medium sm:mt-3 sm:text-[12.5px]"
            style={{
              backgroundColor: "var(--pm-surface-subtle)",
              borderColor: "var(--pm-border)",
              color: "var(--pm-ink-secondary)",
            }}
          >
            <span className="truncate">{record.note}</span>
          </p>
        )}

        {/* Honest Verification Badge */}
        <div
          className="mx-auto mt-3 flex max-w-full items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap sm:mt-4 sm:max-w-[340px] sm:text-[12px]"
          style={{
            backgroundColor: "var(--pm-amber-bg)",
            borderColor: "var(--pm-amber-border)",
            color: "var(--pm-amber-text)",
          }}
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>Payment Not Verified · Confirm in UPI app</span>
        </div>
      </motion.div>

      {/* Secondary Actions */}
      <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-6">
        <button
          type="button"
          onClick={handleCopyUpi}
          className="payme-btn-secondary payme-focus flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[16px] px-2 py-2.5 text-[12px] font-semibold sm:flex-row sm:gap-1.5 sm:text-[13px]"
        >
          {copiedId ? (
            <Check
              className="h-4 w-4 shrink-0"
              style={{ color: "var(--pm-accent-text)" }}
              strokeWidth={2.5}
            />
          ) : (
            <Copy className="h-4 w-4 shrink-0" />
          )}
          <span className="whitespace-nowrap">
            {copiedId ? "Copied" : "Copy ID"}
          </span>
        </button>

        <button
          type="button"
          onClick={handleDownload}
          disabled={isDownloading}
          className="payme-btn-secondary payme-focus flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[16px] px-2 py-2.5 text-[12px] font-semibold disabled:opacity-60 sm:flex-row sm:gap-1.5 sm:text-[13px]"
        >
          {isDownloading ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
          ) : (
            <Download className="h-4 w-4 shrink-0" />
          )}
          <span className="whitespace-nowrap">PNG</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          disabled={isSharing}
          className="payme-btn-secondary payme-focus flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[16px] px-2 py-2.5 text-[12px] font-semibold disabled:opacity-60 sm:flex-row sm:gap-1.5 sm:text-[13px]"
        >
          {isSharing ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
          ) : (
            <Share2 className="h-4 w-4 shrink-0" />
          )}
          <span className="whitespace-nowrap">Share</span>
        </button>
      </div>

      {/* Primary Action */}
      <button
        type="button"
        onClick={onGenerateAnother}
        className="payme-btn-primary payme-focus mt-3 flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold tracking-[-0.01em]"
      >
        <Plus className="h-[18px] w-[18px]" strokeWidth={2.4} />
        <span>Generate Another QR</span>
      </button>

      {/* Expandable UPI Payload Verification */}
      <div
        className="mt-5 border-t pt-3.5"
        style={{ borderColor: "var(--pm-border)" }}
      >
        <button
          type="button"
          aria-expanded={showPayload}
          onClick={() => setShowPayload((prev) => !prev)}
          className="payme-focus flex w-full cursor-pointer items-center justify-between rounded-lg py-1 text-[12.5px] font-medium"
          style={{ color: "var(--pm-ink-muted)" }}
        >
          <span>UPI payment details</span>
          <ChevronDown
            className="h-4 w-4 transition-transform duration-200"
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
                className="mt-2.5 rounded-[14px] border p-3 text-left"
                style={{
                  backgroundColor: "var(--pm-surface-subtle)",
                  borderColor: "var(--pm-border)",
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
                    style={{ color: "var(--pm-accent-text)" }}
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
                  Created {formatRecordTimestamp(record.createdAt)}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
