"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { AlertTriangle, History, QrCode, Settings } from "lucide-react";
import type {
  PayMeeRecord,
  PayMeeTab,
  ThemePreference,
  UpiDraft,
} from "../lib/types";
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
import { createPayMeeRecord } from "../lib/upi";
import { GenerateForm } from "./GenerateForm";
import { HistoryView } from "./HistoryView";
import { QrPreviewCard } from "./QrPreviewCard";
import { SettingsView } from "./SettingsView";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS: { id: PayMeeTab; label: string; icon: typeof QrCode }[] = [
  { id: "generate", label: "Generate", icon: QrCode },
  { id: "history", label: "History", icon: History },
  { id: "settings", label: "Settings", icon: Settings },
];

const MOBILE_NAV_ITEMS: { id: PayMeeTab; label: string; icon: typeof QrCode }[] = [
  { id: "history", label: "History", icon: History },
  { id: "generate", label: "QR", icon: QrCode },
  { id: "settings", label: "Settings", icon: Settings },
];

const EMPTY_DRAFT: UpiDraft = {
  upiId: "",
  amount: "",
  payeeName: "",
  note: "",
};

export function PayMeeApp() {
  const [activeTab, setActiveTab] = useState<PayMeeTab>("generate");
  const [draft, setDraft] = useState<UpiDraft>(EMPTY_DRAFT);
  const [activeRecord, setActiveRecord] = useState<PayMeeRecord | null>(null);
  const [isFromHistory, setIsFromHistory] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const [history, setHistory] = useState<PayMeeRecord[]>([]);
  const [defaultUpiId, setDefaultUpiId] = useState("");
  const [defaultPayeeName, setDefaultPayeeName] = useState("");
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  const [themePreference, setThemePreference] =
    useState<ThemePreference>("system");
  const [systemPrefersDark, setSystemPrefersDark] = useState(false);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Hydrate persisted state from localStorage safely after mount
  useEffect(() => {
    const historyResult = loadHistory();
    setHistory(historyResult.value);
    if (historyResult.error) {
      setStorageWarning(historyResult.error);
    }

    const savedUpi = loadDefaultUpi();
    const savedPayee = loadDefaultPayee();
    const savedTheme = loadThemePreference();

    setDefaultUpiId(savedUpi);
    setDefaultPayeeName(savedPayee);
    setThemePreference(savedTheme);

    if (savedUpi || savedPayee) {
      setDraft((prev) => ({
        ...prev,
        upiId: prev.upiId || savedUpi,
        payeeName: prev.payeeName || savedPayee,
      }));
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemPrefersDark(media.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setSystemPrefersDark(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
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

  const isDark =
    themePreference === "dark" ||
    (themePreference === "system" && systemPrefersDark);

  const handleToggleTheme = useCallback(() => {
    const next: ThemePreference = isDark ? "light" : "dark";
    setThemePreference(next);
    saveThemePreference(next);
  }, [isDark]);

  const handleChangeTheme = useCallback((next: ThemePreference) => {
    setThemePreference(next);
    saveThemePreference(next);
  }, []);

  const handleGenerate = useCallback(
    async (submitted: UpiDraft) => {
      setIsGenerating(true);
      try {
        const numericAmount = Number.parseFloat(submitted.amount);
        const record = createPayMeeRecord({
          upiId: submitted.upiId,
          amount: numericAmount,
          payeeName: submitted.payeeName,
          note: submitted.note,
        });

        // Save latest default UPI ID / payee name conveniently if none saved yet
        if (!defaultUpiId && record.upiId) {
          setDefaultUpiId(record.upiId);
          saveDefaultUpi(record.upiId);
        }
        if (!defaultPayeeName && record.payeeName) {
          setDefaultPayeeName(record.payeeName);
          saveDefaultPayee(record.payeeName);
        }

        const nextHistory = [record, ...history];
        setHistory(nextHistory);
        const writeResult = saveHistory(nextHistory);
        setStorageWarning(writeResult.error);

        setActiveRecord(record);
        setIsFromHistory(false);
        setActiveTab("generate");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } finally {
        setIsGenerating(false);
      }
    },
    [defaultPayeeName, defaultUpiId, history]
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
    setDraft({
      upiId: defaultUpiId || draft.upiId,
      amount: "",
      payeeName: defaultPayeeName || draft.payeeName,
      note: "",
    });
    setActiveTab("generate");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [defaultPayeeName, defaultUpiId, draft.payeeName, draft.upiId]);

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

  const handleSaveDefaults = useCallback(
    (upiId: string, payeeName: string) => {
      setDefaultUpiId(upiId);
      setDefaultPayeeName(payeeName);
      const upiRes = saveDefaultUpi(upiId);
      const payeeRes = saveDefaultPayee(payeeName);
      if (upiRes.error || payeeRes.error) {
        setStorageWarning(upiRes.error || payeeRes.error);
      }
      setDraft((prev) => ({
        ...prev,
        upiId,
        payeeName,
      }));
    },
    []
  );

  const handleTabSelect = useCallback((tab: PayMeeTab) => {
    setActiveTab(tab);
    if (tab !== "generate") {
      setIsFromHistory(false);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="payme-root relative flex min-h-dvh w-full flex-col"
        data-theme={themePreference}
      >
        {/* Top Header */}
        <header className="sticky top-0 z-30 w-full px-4 pt-3 sm:px-6 sm:pt-4">
          <div
            className="mx-auto flex h-[56px] max-w-[720px] items-center justify-between gap-3 rounded-full border px-3 sm:px-4"
            style={{
              backgroundColor: "var(--pm-surface)",
              borderColor: "var(--pm-border)",
              boxShadow: "0 1px 2px rgba(17,24,39,0.04), 0 6px 20px rgba(17,24,39,0.04)",
            }}
          >
            {/* Brand */}
            <button
              type="button"
              onClick={() => {
                setActiveTab("generate");
                if (isFromHistory) {
                  setActiveRecord(null);
                  setIsFromHistory(false);
                }
              }}
              className="payme-focus flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full py-1 pl-0.5 pr-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/payme/logo-96.png"
                alt="PayMee"
                width={32}
                height={32}
                className="h-8 w-8 rounded-[10px] border border-black/10 object-cover"
              />
              <span
                className="payme-display text-[17px] font-bold tracking-[-0.03em]"
                style={{ color: "var(--pm-ink)" }}
              >
                PayMee
              </span>
            </button>

            {/* Desktop Segmented Navigation */}
            <nav
              aria-label="PayMee sections"
              className="hidden items-center gap-1 rounded-full p-1 sm:flex"
              style={{ backgroundColor: "var(--pm-surface-subtle)" }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleTabSelect(item.id)}
                    className="payme-focus relative flex h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors"
                    style={{
                      color: isActive ? "var(--pm-ink)" : "var(--pm-ink-muted)",
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="payme-desktop-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full"
                        style={{
                          backgroundColor: "var(--pm-surface)",
                          boxShadow: "0 1px 3px rgba(17,24,39,0.09)",
                        }}
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" strokeWidth={2.2} />
                    <span className="relative z-10">{item.label}</span>
                    {item.id === "history" && history.length > 0 && (
                      <span
                        className="relative z-10 ml-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10.5px] font-bold tabular-nums"
                        style={{
                          backgroundColor: isActive
                            ? "var(--pm-accent-soft)"
                            : "var(--pm-surface)",
                          color: isActive
                            ? "var(--pm-accent-text)"
                            : "var(--pm-ink-muted)",
                        }}
                      >
                        {history.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Quick Theme Toggle */}
            <ThemeToggle isDark={isDark} onToggle={handleToggleTheme} />
          </div>
        </header>

        {/* Main Focused Column */}
        <main className="mx-auto flex w-full max-w-[460px] flex-1 flex-col px-4 pb-28 pt-4 sm:pb-12 sm:pt-7">
          {/* Storage Warning Banner */}
          {storageWarning && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-[16px] border px-3.5 py-2.5 text-[12.5px] leading-[1.4]"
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

          {/* Subtle Page Intro on Generate Form */}
          {activeTab === "generate" && !activeRecord && (
            <div className="mb-4 text-center sm:mb-6">
              <h1
                className="payme-display text-[25px] font-bold leading-[1.12] tracking-[-0.035em] sm:text-[31px]"
                style={{ color: "var(--pm-ink)" }}
              >
                Create Payment QR
              </h1>
              <p
                className="mt-1 text-[13.5px] leading-[1.42] sm:mt-1.5 sm:text-[14.5px]"
                style={{ color: "var(--pm-ink-muted)" }}
              >
                Generate a scannable UPI QR with an exact INR amount.
              </p>
            </div>
          )}

          {/* Animated View Content */}
          <AnimatePresence mode="wait">
            {activeTab === "generate" && activeRecord && (
              <QrPreviewCard
                key={`qr-${activeRecord.id}`}
                record={activeRecord}
                isFromHistory={isFromHistory}
                onBack={handleBackFromQr}
                onGenerateAnother={handleGenerateAnother}
                onToast={showToast}
              />
            )}

            {activeTab === "generate" && !activeRecord && (
              <GenerateForm
                key="generate-form"
                draft={draft}
                onChange={setDraft}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
              />
            )}

            {activeTab === "history" && (
              <HistoryView
                key="history-view"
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
              <SettingsView
                key="settings-view"
                defaultUpiId={defaultUpiId}
                defaultPayeeName={defaultPayeeName}
                themePreference={themePreference}
                onSaveDefaults={handleSaveDefaults}
                onChangeTheme={handleChangeTheme}
                onToast={showToast}
              />
            )}
          </AnimatePresence>

          {/* Subtle Desktop Footer */}
          <footer
            className="mt-auto hidden pt-6 text-center text-[12px] sm:block"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            PayMee · Client-side UPI QR generator · No payments processed here
          </footer>
        </main>

        {/* Mobile Floating Capsule Navigation (faithful to PayMee Android APK) */}
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-30 px-4 sm:hidden"
          style={{
            paddingBottom: "max(14px, env(safe-area-inset-bottom))",
          }}
        >
          <div
            className="mx-auto grid max-w-[360px] grid-cols-3 rounded-[26px] border p-1.5"
            style={{
              backgroundColor: "var(--pm-surface)",
              borderColor: "var(--pm-border)",
              boxShadow: "var(--pm-shadow-nav)",
            }}
          >
            {MOBILE_NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleTabSelect(item.id)}
                  className="payme-focus relative flex h-[54px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[20px] transition-colors"
                  style={{
                    color: isActive
                      ? "var(--pm-accent-text)"
                      : "var(--pm-ink-muted)",
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="payme-mobile-tab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-[20px]"
                      style={{ backgroundColor: "var(--pm-accent-soft)" }}
                    />
                  )}
                  <span className="relative z-10 flex items-center justify-center">
                    <Icon className="h-[20px] w-[20px]" strokeWidth={isActive ? 2.3 : 1.9} />
                    {item.id === "history" && history.length > 0 && (
                      <span
                        className="absolute -right-2.5 -top-1 inline-flex h-[15px] min-w-[15px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none tabular-nums"
                        style={{
                          backgroundColor: "var(--pm-brand)",
                          color: "var(--pm-brand-ink)",
                        }}
                      >
                        {history.length > 99 ? "99+" : history.length}
                      </span>
                    )}
                  </span>
                  <span className="relative z-10 text-[11px] font-semibold">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Floating Status Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="pointer-events-none fixed left-1/2 z-50 -translate-x-1/2 rounded-full border px-4 py-2 text-[13px] font-semibold whitespace-nowrap bottom-[86px] sm:bottom-6"
              style={{
                backgroundColor: "var(--pm-ink)",
                color: "var(--pm-bg)",
                borderColor: "var(--pm-border)",
                boxShadow: "0 10px 28px rgba(0, 0, 0, 0.22)",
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
