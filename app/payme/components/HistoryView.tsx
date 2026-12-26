"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { History, QrCode, Search, Trash2, X } from "lucide-react";
import type { PayMeeRecord } from "../lib/types";
import { formatInrDisplay, formatRecordTimestamp } from "../lib/upi";
import { ClearHistoryDialog } from "./ClearHistoryDialog";

interface HistoryViewProps {
  records: PayMeeRecord[];
  onReopen: (record: PayMeeRecord) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onGoToGenerate: () => void;
}

/**
 * Direct visual recreation of PayMee Android's HistoryScreen:
 * Large bold History header + clear-all icon, filled rounded search field,
 * elevated rounded-[24px] cards with circular green QR badge, bold amount,
 * UPI ID, note, timestamp, and red trash icon.
 */
export function HistoryView({
  records,
  onReopen,
  onDelete,
  onClearAll,
  onGoToGenerate,
}: HistoryViewProps) {
  const [query, setQuery] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return records;
    const numericQuery = q.replace(/[₹,\s]/g, "");

    return records.filter((record) => {
      if (record.upiId.toLowerCase().includes(q)) return true;
      if (record.payeeName.toLowerCase().includes(q)) return true;
      if (record.note.toLowerCase().includes(q)) return true;
      if (
        numericQuery &&
        (record.amountParam.includes(numericQuery) ||
          String(record.amount).includes(numericQuery))
      ) {
        return true;
      }
      return false;
    });
  }, [records, query]);

  return (
    <motion.section
      aria-label="Generated QR code history"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[calc(100dvh-118px)] w-full flex-col px-6 pb-8 pt-6"
    >
      {/* Header Row matching APK 07_history.png */}
      <div className="flex items-center justify-between gap-3">
        <h1
          className="payme-display text-[28px] font-extrabold tracking-[-0.025em]"
          style={{ color: "var(--pm-ink)" }}
        >
          History
        </h1>

        {records.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            aria-label="Clear all history"
            title="Clear all history"
            className="payme-focus flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors"
            style={{ color: "var(--pm-ink)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--pm-danger-soft)";
              e.currentTarget.style.color = "var(--pm-danger)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "var(--pm-ink)";
            }}
          >
            <Trash2 className="h-[22px] w-[22px]" strokeWidth={2.1} />
          </button>
        )}
      </div>

      {/* Filled Search Field matching APK */}
      <div className="relative mt-4">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 h-[20px] w-[20px] -translate-y-1/2"
          style={{ color: "var(--pm-ink-secondary)" }}
          strokeWidth={2}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by amount or UPI ID"
          aria-label="Search payment QR history"
          className="payme-field h-[54px] w-full rounded-[24px] pl-12 pr-11 text-[15.5px] font-medium"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery("")}
            className="payme-focus absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
            style={{
              color: "var(--pm-ink-muted)",
              backgroundColor: "var(--pm-surface)",
            }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Empty State or Cards */}
      {filteredRecords.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
          <History
            className="h-16 w-16"
            strokeWidth={1.6}
            style={{ color: "var(--pm-ink-muted)", opacity: 0.28 }}
          />
          <p
            className="mt-4 text-[17px] font-semibold"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            {query.trim() ? "No results found" : "No history yet"}
          </p>
          {query.trim() ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="payme-btn-outline payme-focus mt-5 inline-flex h-[42px] cursor-pointer items-center rounded-full px-5 text-[13.5px] font-bold"
            >
              Clear search
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoToGenerate}
              className="payme-btn-primary payme-focus mt-6 inline-flex h-[46px] cursor-pointer items-center rounded-full px-6 text-[14.5px] font-bold"
            >
              Generate QR
            </button>
          )}
        </div>
      ) : (
        <ul className="mt-5 space-y-4" role="list">
          <AnimatePresence initial={false}>
            {filteredRecords.map((record, index) => {
              const amountLabel = formatInrDisplay(record.amount);
              return (
                <motion.li
                  key={record.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    transition: { duration: 0.16 },
                  }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(index * 0.04, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="payme-card flex items-center gap-1 p-1.5"
                  style={{ borderRadius: "24px" }}
                >
                  <button
                    type="button"
                    onClick={() => onReopen(record)}
                    aria-label={`Reopen QR for ${amountLabel} to ${record.upiId}`}
                    className="payme-focus flex min-w-0 flex-1 cursor-pointer items-center gap-4 rounded-[20px] p-2.5 text-left transition-transform duration-150 active:scale-[0.985]"
                  >
                    {/* Green circular QR icon — matches APK 07_history.png */}
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: "var(--pm-accent-soft)",
                        color: "var(--pm-accent-icon)",
                      }}
                    >
                      <QrCode className="h-[22px] w-[22px]" strokeWidth={2.2} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="payme-display text-[22px] font-extrabold leading-[1.15] tracking-[-0.02em] tabular-nums"
                          style={{ color: "var(--pm-ink)" }}
                        >
                          {amountLabel}
                        </span>
                        <span
                          className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                          style={{
                            backgroundColor: "var(--pm-amber-bg)",
                            color: "var(--pm-amber-text)",
                          }}
                        >
                          Not verified
                        </span>
                      </div>

                      <p
                        className="mt-0.5 truncate text-[13px] font-semibold"
                        style={{ color: "var(--pm-ink-secondary)" }}
                      >
                        {record.upiId}
                        {record.note ? ` · ${record.note}` : ""}
                      </p>

                      <p
                        className="mt-0.5 text-[13px] font-medium tabular-nums"
                        style={{ color: "var(--pm-ink-muted)" }}
                      >
                        {formatRecordTimestamp(record.createdAt)}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(record.id)}
                    aria-label={`Delete ${amountLabel} QR for ${record.upiId}`}
                    title="Delete entry"
                    className="payme-focus mr-1 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
                    style={{ color: "var(--pm-danger)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "var(--pm-danger-soft)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <Trash2 className="h-[20px] w-[20px]" strokeWidth={2} />
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}

      <ClearHistoryDialog
        open={confirmOpen}
        count={records.length}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          onClearAll();
        }}
      />
    </motion.section>
  );
}
