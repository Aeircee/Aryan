"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { AlertTriangle, History, QrCode, User } from "lucide-react";
import type { PayMeeRecord, PayMeeTab } from "../lib/types";
import {
  loadDefaultUpi,
  loadHistory,
  saveDefaultUpi,
  saveHistory,
} from "../lib/storage";
import { createPayMeeRecord, validateAmount, validateUpiId } from "../lib/upi";
import { DetailsSheet } from "./DetailsSheet";
import { HistoryView } from "./HistoryView";
import { ProfileView } from "./ProfileView";
import { QrPreviewCard } from "./QrPreviewCard";
import { QrScreen } from "./QrScreen";

const BOTTOM_TABS: { id: PayMeeTab; label: string; icon: typeof QrCode }[] = [
  { id: "history", label: "History", icon: History },
  { id: "generate", label: "QR", icon: QrCode },
  { id: "settings", label: "Profile", icon: User },
];

export function PayMeeApp() {
  const [activeTab, setActiveTab] = useState<PayMeeTab>("generate");
  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("0");
  const [amountError, setAmountError] = useState<string | null>(null);

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [pendingGenerateAfterSave, setPendingGenerateAfterSave] = useState(false);

  const [activeRecord, setActiveRecord] = useState<PayMeeRecord | null>(null);
  const [isFromHistory, setIsFromHistory] = useState(false);

  // Only explicitly confirmed completed payments are stored in history
  const [history, setHistory] = useState<PayMeeRecord[]>([]);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const historyResult = loadHistory();
      setHistory(historyResult.value);
      if (historyResult.error) {
        setStorageWarning(historyResult.error);
      }
      setUpiId(loadDefaultUpi());
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const handleKeyPress = useCallback((key: string) => {
    setAmountError(null);
    setAmount((prev) => {
      if (key === "backspace") {
        if (prev.length <= 1) return "0";
        return prev.slice(0, -1);
      }
      if (key === ".") {
        if (prev.includes(".")) return prev;
        return `${prev}.`;
      }
      if (prev.includes(".")) {
        const [, frac = ""] = prev.split(".");
        if (frac.length >= 2) return prev;
        return `${prev}${key}`;
      }
      if (prev === "0") {
        return key;
      }
      if (prev.length >= 7) return prev;
      return `${prev}${key}`;
    });
  }, []);

  // Generating a QR does NOT save it to History until user explicitly marks it Completed.
  const createAndShowRecord = useCallback(
    (targetUpiId: string, amountStr: string) => {
      const normalizedAmount = amountStr.endsWith(".")
        ? amountStr.slice(0, -1)
        : amountStr;
      const amtErr = validateAmount(normalizedAmount);
      if (amtErr) {
        setAmountError(amtErr);
        return;
      }
      const numericAmount = Number.parseFloat(normalizedAmount);
      const record = createPayMeeRecord({
        upiId: targetUpiId,
        amount: numericAmount,
      });

      setActiveRecord(record);
      setIsFromHistory(false);
      setActiveTab("generate");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    []
  );

  const handleGenerate = useCallback(() => {
    const normalizedAmount = amount.endsWith(".") ? amount.slice(0, -1) : amount;
    const amtErr = validateAmount(normalizedAmount);
    if (amtErr) {
      setAmountError(amtErr);
      return;
    }

    if (!upiId || validateUpiId(upiId) !== null) {
      setPendingGenerateAfterSave(true);
      setDetailsOpen(true);
      return;
    }

    createAndShowRecord(upiId, normalizedAmount);
  }, [amount, createAndShowRecord, upiId]);

  const handleConfirmCompleted = useCallback(
    (record: PayMeeRecord) => {
      if (history.some((item) => item.id === record.id)) {
        return;
      }
      const confirmedRecord: PayMeeRecord = {
        ...record,
        confirmedAt: new Date().toISOString(),
        confirmationSource: "manual",
      };
      const nextHistory = [confirmedRecord, ...history];
      setHistory(nextHistory);
      setActiveRecord(confirmedRecord);
      const writeResult = saveHistory(nextHistory);
      setStorageWarning(writeResult.error);
      showToast("Payment marked completed & saved");
    },
    [history, showToast]
  );

  const handleSaveUpi = useCallback(
    (nextUpiId: string) => {
      setUpiId(nextUpiId);
      const uRes = saveDefaultUpi(nextUpiId);
      if (uRes.error) {
        setStorageWarning(uRes.error);
      }

      const shouldGenerate = pendingGenerateAfterSave;
      setPendingGenerateAfterSave(false);
      setDetailsOpen(false);

      if (shouldGenerate) {
        createAndShowRecord(nextUpiId, amount);
      } else {
        showToast("UPI ID updated");
      }
    },
    [amount, createAndShowRecord, pendingGenerateAfterSave, showToast]
  );

  const handleSaveProfile = useCallback((nextUpiId: string) => {
    setUpiId(nextUpiId);
    const uRes = saveDefaultUpi(nextUpiId);
    if (uRes.error) {
      setStorageWarning(uRes.error);
    }
  }, []);

  const handleReopenFromHistory = useCallback((record: PayMeeRecord) => {
    setActiveRecord(record);
    setIsFromHistory(true);
    setActiveTab("generate");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBackFromQr = useCallback(() => {
    if (isFromHistory) {
      setActiveRecord(null);
      setIsFromHistory(false);
      setActiveTab("history");
      return;
    }
    setActiveRecord(null);
  }, [isFromHistory]);

  const handleGenerateAnother = useCallback(() => {
    setActiveRecord(null);
    setIsFromHistory(false);
    setAmount("0");
    setAmountError(null);
    setActiveTab("generate");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleDeleteRecord = useCallback(
    (id: string) => {
      const next = history.filter((item) => item.id !== id);
      setHistory(next);
      const writeResult = saveHistory(next);
      setStorageWarning(writeResult.error);
      if (activeRecord?.id === id) {
        setActiveRecord(null);
        setIsFromHistory(false);
      }
      showToast("Record removed");
    },
    [activeRecord?.id, history, showToast]
  );

  const handleClearAllHistory = useCallback(() => {
    setHistory([]);
    const writeResult = saveHistory([]);
    setStorageWarning(writeResult.error);
    if (isFromHistory) {
      setActiveRecord(null);
      setIsFromHistory(false);
    }
    showToast("History cleared");
  }, [isFromHistory, showToast]);

  const handleTabSelect = useCallback((tab: PayMeeTab) => {
    setActiveTab(tab);
    if (tab !== "generate") {
      setIsFromHistory(false);
    }
  }, []);

  const showingQrResult = activeTab === "generate" && activeRecord !== null;
  const activeIsConfirmed = activeRecord
    ? history.some((item) => item.id === activeRecord.id)
    : false;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="payme-root relative flex min-h-dvh w-full flex-col"
        data-theme="dark"
      >
        <main
          className={`mx-auto flex w-full max-w-[430px] flex-1 flex-col ${
            showingQrResult ? "" : "pb-[106px]"
          }`}
        >
          {storageWarning && (
            <div
              role="alert"
              className="mx-6 mt-4 flex items-start gap-2 rounded-[18px] border px-3.5 py-2.5 text-[12.5px] leading-[1.4]"
              style={{
                backgroundColor: "var(--pm-amber-bg)",
                borderColor: "var(--pm-amber-border)",
                color: "var(--pm-amber-text)",
              }}
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{storageWarning}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {showingQrResult && activeRecord && (
              <QrPreviewCard
                key={`qr-result-${activeRecord.id}`}
                record={activeRecord}
                isFromHistory={isFromHistory}
                isConfirmedCompleted={activeIsConfirmed}
                onConfirmCompleted={handleConfirmCompleted}
                onBack={handleBackFromQr}
                onGenerateAnother={handleGenerateAnother}
                onToast={showToast}
              />
            )}

            {activeTab === "generate" && !activeRecord && (
              <QrScreen
                key="qr-keypad"
                upiId={upiId}
                amount={amount}
                amountError={amountError}
                onKeyPress={handleKeyPress}
                onOpenUpiEditor={() => {
                  setPendingGenerateAfterSave(false);
                  setDetailsOpen(true);
                }}
                onGenerate={handleGenerate}
                isSheetOpen={detailsOpen}
              />
            )}

            {activeTab === "history" && (
              <HistoryView
                key="history-tab"
                records={history}
                onReopen={handleReopenFromHistory}
                onDelete={handleDeleteRecord}
                onClearAll={handleClearAllHistory}
                onGoToGenerate={() => {
                  setActiveRecord(null);
                  setIsFromHistory(false);
                  setActiveTab("generate");
                }}
              />
            )}

            {activeTab === "settings" && (
              <ProfileView
                key="profile-tab"
                upiId={upiId}
                onSaveProfile={handleSaveProfile}
                onToast={showToast}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Floating Capsule Bottom Navigation Bar */}
        {!showingQrResult && (
          <nav
            aria-label="PayMee navigation"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-[18px]"
            style={{
              paddingBottom: "max(16px, env(safe-area-inset-bottom))",
            }}
          >
            <div
              className="payme-glass-nav pointer-events-auto grid h-[74px] w-full max-w-[390px] grid-cols-3 rounded-[28px] p-2"
            >
              {BOTTOM_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-current={isSelected ? "page" : undefined}
                    onClick={() => handleTabSelect(tab.id)}
                    className="payme-focus relative flex cursor-pointer flex-col items-center justify-center gap-[4px] rounded-[22px] transition-colors"
                    style={{
                      color: isSelected
                        ? "var(--pm-accent)"
                        : "var(--pm-ink-muted)",
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="payme-bottom-nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-[22px] border"
                        style={{
                          backgroundColor: "var(--pm-accent-pill)",
                          borderColor: "var(--pm-accent-border)",
                        }}
                      />
                    )}
                    <motion.span
                      animate={{ scale: isSelected ? 1.06 : 1 }}
                      transition={{ type: "spring", stiffness: 460, damping: 26 }}
                      className="relative z-10 inline-flex"
                    >
                      <Icon
                        className="h-[22px] w-[22px]"
                        strokeWidth={isSelected ? 2.25 : 1.9}
                      />
                    </motion.span>
                    <span
                      className={`relative z-10 text-[11.5px] leading-none ${
                        isSelected ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* UPI ID Editor Sheet */}
        <DetailsSheet
          open={detailsOpen}
          upiId={upiId}
          title={pendingGenerateAfterSave ? "Enter your UPI ID" : "Edit UPI ID"}
          subtitle="Used to generate your UPI payment QR."
          submitLabel={pendingGenerateAfterSave ? "Save & Generate QR" : "Save"}
          onClose={() => {
            setDetailsOpen(false);
            setPendingGenerateAfterSave(false);
          }}
          onSave={handleSaveUpi}
        />

        {/* Floating Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={`pointer-events-none fixed left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold ${
                showingQrResult ? "bottom-7" : "bottom-[104px]"
              }`}
              style={{
                backgroundColor: "var(--pm-ink)",
                color: "var(--pm-bg)",
                borderColor: "rgba(255, 255, 255, 0.14)",
                boxShadow: "0 10px 28px rgba(0, 0, 0, 0.4)",
              }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
