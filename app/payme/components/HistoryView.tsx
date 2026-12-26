"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  History,
  Plus,
  QrCode,
  Search,
  Trash2,
  X,
} from "lucide-react";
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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <h2
            className="payme-display text-[22px] font-bold tracking-[-0.025em]"
            style={{ color: "var(--pm-ink)" }}
          >
            History
          </h2>
          {records.length > 0 && (
            <span
              className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full px-2 text-[11.5px] font-semibold tabular-nums"
              style={{
                backgroundColor: "var(--pm-surface-subtle)",
                color: "var(--pm-ink-muted)",
                border: "1px solid var(--pm-border)",
              }}
            >
              {records.length}
            </span>
          )}
        </div>

        {records.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="payme-focus inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold transition-colors"
            style={{
              color: "var(--pm-danger)",
              backgroundColor: "var(--pm-danger-soft)",
            }}
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Search Bar */}
      {records.length > 0 && (
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--pm-ink-muted)" }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by amount, UPI ID, or note"
            aria-label="Search payment QR history"
            className="payme-field h-[44px] w-full rounded-[14px] pl-10 pr-10 text-[14.5px]"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="payme-focus absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
              style={{
                color: "var(--pm-ink-muted)",
                backgroundColor: "var(--pm-surface)",
              }}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      {/* List or Empty State */}
      {records.length === 0 ? (
        <div className="payme-card px-6 py-14 text-center">
          <div
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-[18px]"
            style={{
              backgroundColor: "var(--pm-surface-subtle)",
              color: "var(--pm-ink-muted)",
            }}
          >
            <History className="h-6 w-6" strokeWidth={1.9} />
          </div>
          <h3
            className="payme-display mt-4 text-[17px] font-semibold tracking-[-0.015em]"
            style={{ color: "var(--pm-ink)" }}
          >
            No QR codes yet
          </h3>
          <p
            className="mx-auto mt-1.5 max-w-[260px] text-[13.5px] leading-[1.45]"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            Every payment QR you generate is automatically saved here on this
            device.
          </p>
          <button
            type="button"
            onClick={onGoToGenerate}
            className="payme-btn-primary payme-focus mt-6 inline-flex h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-5 text-[14px] font-semibold"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            <span>Create your first QR</span>
          </button>
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="payme-card px-6 py-12 text-center">
          <p
            className="text-[15px] font-semibold"
            style={{ color: "var(--pm-ink)" }}
          >
            No matching records
          </p>
          <p
            className="mt-1 text-[13.5px]"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            Try searching a different amount, UPI ID, or note.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="payme-btn-secondary payme-focus mt-4 inline-flex min-h-[38px] cursor-pointer items-center rounded-full px-4 text-[13px] font-semibold"
          >
            Clear search
          </button>
        </div>
      ) : (
        <ul className="space-y-2.5" role="list">
          <AnimatePresence initial={false}>
            {filteredRecords.map((record, index) => {
              const amountLabel = formatInrDisplay(record.amount);
              return (
                <motion.li
                  key={record.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
                  transition={{
                    duration: 0.24,
                    delay: Math.min(index * 0.03, 0.18),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="payme-card flex items-center gap-1 p-2 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onReopen(record)}
                    className="payme-focus flex min-w-0 flex-1 cursor-pointer items-center gap-3.5 rounded-[18px] p-2.5 text-left transition-transform duration-150 active:scale-[0.99]"
                    aria-label={`Reopen QR for ${amountLabel} to ${record.upiId}`}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px]"
                      style={{
                        backgroundColor: "var(--pm-accent-soft)",
                        color: "var(--pm-accent-text)",
                      }}
                    >
                      <QrCode className="h-5 w-5" strokeWidth={2} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className="payme-display text-[17.5px] font-bold tracking-[-0.02em] tabular-nums"
                          style={{ color: "var(--pm-ink)" }}
                        >
                          {amountLabel}
                        </span>
                        <span
                          className="shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
                          style={{
                            backgroundColor: "var(--pm-amber-bg)",
                            color: "var(--pm-amber-text)",
                          }}
                        >
                          Not verified
                        </span>
                      </div>

                      <p
                        className="mt-0.5 truncate text-[13.5px] font-medium"
                        style={{ color: "var(--pm-ink-secondary)" }}
                      >
                        {record.upiId}
                      </p>

                      {(record.payeeName || record.note) && (
                        <p
                          className="mt-0.5 truncate text-[12px]"
                          style={{ color: "var(--pm-ink-muted)" }}
                        >
                          {[record.payeeName, record.note]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}

                      <p
                        className="mt-1 text-[11.5px] tabular-nums"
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
                    className="payme-focus mr-1 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
                    style={{ color: "var(--pm-ink-muted)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--pm-danger)";
                      e.currentTarget.style.backgroundColor = "var(--pm-danger-soft)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "var(--pm-ink-muted)";
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <Trash2 className="h-[17px] w-[17px]" />
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}

      {records.length > 0 && (
        <p
          className="pt-1 text-center text-[12px]"
          style={{ color: "var(--pm-ink-muted)" }}
        >
          Stored locally in this browser. No account required.
        </p>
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
