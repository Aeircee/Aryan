"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { AlertTriangle, History, QrCode, User } from "lucide-react";
import type { PayMeeRecord, PayMeeTab, ThemePreference } from "../lib/types";
import {
  loadDefaultPayee,
  loadDefaultUpi,
  loadHistory,
  loadThemePreference,
  saveDefaultPayee,
  saveDefaultUpi,
  saveHistory,
  saveThemePreference,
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

function subscribeSystemTheme(callback: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getSystemThemeSnapshot(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getServerSystemThemeSnapshot(): boolean {
  return false;
}

export function PayMeeApp() {
  const [activeTab, setActiveTab] = useState<PayMeeTab>("generate");
  const [upiId, setUpiId] = useState("");
  const [payeeName, setPayeeName] = useState("");
  const [note, setNote] = useState("");
  const [amount, setAmount] = useState("0");
  const [amountError, setAmountError] = useState<string | null>(null);

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [pendingGenerateAfterSave, setPendingGenerateAfterSave] = useState(false);

  const [activeRecord, setActiveRecord] = useState<PayMeeRecord | null>(null);
  const [isFromHistory, setIsFromHistory] = useState(false);

  const [history, setHistory] = useState<PayMeeRecord[]>([]);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  const [themePreference, setThemePreference] =
    useState<ThemePreference>("system");
  const systemPrefersDark = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemThemeSnapshot,
    getServerSystemThemeSnapshot
  );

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
      setPayeeName(loadDefaultPayee());
      setThemePreference(loadThemePreference());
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
    }, 2200);
  }, []);

  const isDark =
    themePreference === "dark" ||
    (themePreference === "system" && systemPrefersDark);

  const handleToggleTheme = useCallback(() => {
    const next: ThemePreference = isDark ? "light" : "dark";
    setThemePreference(next);
    saveThemePreference(next);
  }, [isDark]);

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
      // Cap fractional digits to 2 (paise) and integer digits to 7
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

  const createAndShowRecord = useCallback(
    (values: { upiId: string; payeeName: string; note: string; amountStr: string }) => {
      const normalizedAmount = values.amountStr.endsWith(".")
        ? values.amountStr.slice(0, -1)
        : values.amountStr;
      const amtErr = validateAmount(normalizedAmount);
      if (amtErr) {
        setAmountError(amtErr);
        return;
      }
      const numericAmount = Number.parseFloat(normalizedAmount);
      const record = createPayMeeRecord({
        upiId: values.upiId,
        amount: numericAmount,
        payeeName: values.payeeName,
        note: values.note,
      });

      const nextHistory = [record, ...history];
      setHistory(nextHistory);
      const writeResult = saveHistory(nextHistory);
      setStorageWarning(writeResult.error);

      setActiveRecord(record);
      setIsFromHistory(false);
      setActiveTab("generate");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [history]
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

    createAndShowRecord({
      upiId,
      payeeName,
      note,
      amountStr: normalizedAmount,
    });
  }, [amount, createAndShowRecord, note, payeeName, upiId]);

  const handleSaveDetails = useCallback(
    (values: { upiId: string; payeeName: string; note: string }) => {
      setUpiId(values.upiId);
      setPayeeName(values.payeeName);
      setNote(values.note);

      const uRes = saveDefaultUpi(values.upiId);
      const pRes = saveDefaultPayee(values.payeeName);
      if (uRes.error || pRes.error) {
        setStorageWarning(uRes.error || pRes.error);
      }

      const shouldGenerate = pendingGenerateAfterSave;
      setPendingGenerateAfterSave(false);
      setDetailsOpen(false);

      if (shouldGenerate) {
        createAndShowRecord({
          upiId: values.upiId,
          payeeName: values.payeeName,
          note: values.note,
          amountStr: amount,
        });
      } else {
        showToast("Payment details updated");
      }
    },
    [amount, createAndShowRecord, pendingGenerateAfterSave, showToast]
  );

  const handleSaveProfile = useCallback(
    (nextUpiId: string, nextPayeeName: string) => {
      setUpiId(nextUpiId);
      setPayeeName(nextPayeeName);
      const uRes = saveDefaultUpi(nextUpiId);
      const pRes = saveDefaultPayee(nextPayeeName);
      if (uRes.error || pRes.error) {
        setStorageWarning(uRes.error || pRes.error);
      }
    },
    []
  );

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
    setNote("");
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
      showToast("Entry removed");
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

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="payme-root relative flex min-h-dvh w-full flex-col"
        data-theme={themePreference}
      >
        {/* Seamless centered app column — matches APK phone rhythm cleanly on desktop & mobile */}
        <main
          className={`mx-auto flex w-full max-w-[430px] flex-1 flex-col ${
            showingQrResult ? "" : "pb-[108px]"
          }`}
        >
          {/* Storage warning banner (only if localStorage is blocked/full) */}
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
                onBack={handleBackFromQr}
                onGenerateAnother={handleGenerateAnother}
                onToast={showToast}
              />
            )}

            {activeTab === "generate" && !activeRecord && (
              <QrScreen
                key="qr-keypad"
                upiId={upiId}
                payeeName={payeeName}
                note={note}
                amount={amount}
                amountError={amountError}
                onKeyPress={handleKeyPress}
                onOpenDetails={() => {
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
                payeeName={payeeName}
                isDark={isDark}
                onToggleTheme={handleToggleTheme}
                onSaveProfile={handleSaveProfile}
                onToast={showToast}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Exact Floating Capsule Bottom Navigation Bar from APK (History | QR | Profile) */}
        {!showingQrResult && (
          <nav
            aria-label="PayMee navigation"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-[18px]"
            style={{
              paddingBottom: "max(16px, env(safe-area-inset-bottom))",
            }}
          >
            <div
              className="pointer-events-auto grid h-[74px] w-full max-w-[390px] grid-cols-3 rounded-[28px] border p-2 backdrop-blur-md"
              style={{
                backgroundColor: "color-mix(in srgb, var(--pm-surface) 92%, transparent)",
                borderColor: "var(--pm-border)",
                boxShadow: "var(--pm-shadow-nav)",
              }}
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
                        ? "var(--pm-accent-text)"
                        : "var(--pm-ink-muted)",
                    }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="payme-bottom-nav-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-[22px]"
                        style={{ backgroundColor: "var(--pm-accent-pill)" }}
                      />
                    )}
                    <Icon
                      className="relative z-10 h-[22px] w-[22px]"
                      strokeWidth={isSelected ? 2.3 : 2}
                    />
                    <span
                      className={`relative z-10 text-[11.5px] leading-none ${
                        isSelected ? "font-bold" : "font-semibold"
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

        {/* Payment Details Bottom Sheet / Dialog */}
        <DetailsSheet
          open={detailsOpen}
          upiId={upiId}
          payeeName={payeeName}
          note={note}
          title={pendingGenerateAfterSave ? "Enter your UPI ID" : "Payment Details"}
          subtitle={
            pendingGenerateAfterSave
              ? "Add the UPI ID that should receive this payment."
              : "Set your UPI ID, optional payee name, and payment note."
          }
          submitLabel={pendingGenerateAfterSave ? "Save & Generate QR" : "Save"}
          onClose={() => {
            setDetailsOpen(false);
            setPendingGenerateAfterSave(false);
          }}
          onSave={handleSaveDetails}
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
              className={`pointer-events-none fixed left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold ${
                showingQrResult ? "bottom-7" : "bottom-[104px]"
              }`}
              style={{
                backgroundColor: "var(--pm-ink)",
                color: "var(--pm-bg)",
                boxShadow: "0 10px 28px rgba(0, 0, 0, 0.24)",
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
