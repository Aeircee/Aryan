"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  History,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { PayMeeRecord } from "../lib/types";
import {
  formatInrDisplay,
  formatTimeOnly,
  getTodayAndMonthTotals,
  groupRecordsByMonthAndDay,
} from "../lib/upi";
import { ClearHistoryDialog } from "./ClearHistoryDialog";

interface HistoryViewProps {
  records: PayMeeRecord[];
  onReopen: (record: PayMeeRecord) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onGoToGenerate: () => void;
}

/**
 * Paytm-style completed payments ledger with per-day and per-month totals.
 * Only records explicitly marked completed by the user appear here.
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

  const summary = useMemo(() => getTodayAndMonthTotals(records), [records]);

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

  const monthGroups = useMemo(
    () => groupRecordsByMonthAndDay(filteredRecords),
    [filteredRecords]
  );

  return (
    <motion.section
      aria-label="Completed payment history"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[calc(100dvh-108px)] w-full flex-col px-5 pb-8 pt-6"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3 px-1">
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
            className="payme-focus flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors"
            style={{ color: "var(--pm-ink-secondary)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--pm-danger-soft)";
              e.currentTarget.style.color = "var(--pm-danger)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "var(--pm-ink-secondary)";
            }}
          >
            <Trash2 className="h-[20px] w-[20px]" strokeWidth={2.1} />
          </button>
        )}
      </div>

      {/* Paytm-style Summary Totals (Today & This Month) */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="payme-card p-4" style={{ borderRadius: "22px" }}>
          <p
            className="text-[11.5px] font-semibold uppercase tracking-[0.05em]"
            style={{ color: "var(--pm-brand)" }}
          >
            Today
          </p>
          <p
            className="payme-display mt-1.5 text-[24px] font-extrabold leading-none tracking-[-0.025em] tabular-nums"
            style={{ color: "var(--pm-ink)" }}
          >
            {formatInrDisplay(summary.todayTotal)}
          </p>
          <p
            className="mt-1.5 text-[12px] font-medium tabular-nums"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            {`${summary.todayCount} ${summary.todayCount === 1 ? "payment" : "payments"}`}
          </p>
        </div>

        <div className="payme-card p-4" style={{ borderRadius: "22px" }}>
          <p
            className="truncate text-[11.5px] font-semibold uppercase tracking-[0.05em]"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            {summary.monthLabel.split(" ")[0]}
          </p>
          <p
            className="payme-display mt-1.5 text-[24px] font-extrabold leading-none tracking-[-0.025em] tabular-nums"
            style={{ color: "var(--pm-ink)" }}
          >
            {formatInrDisplay(summary.monthTotal)}
          </p>
          <p
            className="mt-1.5 text-[12px] font-medium tabular-nums"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            {`${summary.monthCount} ${summary.monthCount === 1 ? "payment" : "payments"}`}
          </p>
        </div>
      </div>

      {/* Honest Self-Confirmed Note */}
      <p
        className="mt-2.5 px-1 text-[11.5px]"
        style={{ color: "var(--pm-ink-muted)" }}
      >
        Only payments you marked completed appear here (not bank-verified).
      </p>

      {/* Search Bar */}
      {records.length > 0 && (
        <div className="relative mt-4">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-[19px] w-[19px] -translate-y-1/2"
            style={{ color: "var(--pm-ink-muted)" }}
            strokeWidth={2}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search amount or UPI ID"
            aria-label="Search completed payment history"
            className="payme-field h-[48px] w-full rounded-[22px] pl-11 pr-10 text-[15px] font-medium"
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
      )}

      {/* Empty State or Paytm-style Month -> Day Grouped Passbook */}
      {monthGroups.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-14 text-center">
          <History
            className="h-14 w-14"
            strokeWidth={1.6}
            style={{ color: "var(--pm-ink-muted)", opacity: 0.3 }}
          />
          <p
            className="mt-4 text-[17px] font-semibold"
            style={{ color: "var(--pm-ink)" }}
          >
            {query.trim() ? "No matching payments" : "No completed payments yet"}
          </p>
          <p
            className="mt-1.5 max-w-[260px] text-[13.5px] leading-[1.45]"
            style={{ color: "var(--pm-ink-muted)" }}
          >
            {query.trim()
              ? "Try a different amount or UPI ID."
              : "Generate a QR, receive payment, then tap Mark as Completed to log it here."}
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
              className="payme-btn-primary payme-focus mt-6 inline-flex h-[46px] cursor-pointer items-center rounded-full px-6 text-[14.5px] font-extrabold"
            >
              Create QR
            </button>
          )}
        </div>
      ) : (
        <div className="mt-5 space-y-6">
          {monthGroups.map((month) => (
            <div key={month.monthKey} className="space-y-3">
              {/* Month Header with Monthly Total — Paytm Passbook style */}
              <div className="flex items-baseline justify-between gap-2 px-1">
                <div>
                  <h2
                    className="payme-display text-[13px] font-bold uppercase tracking-[0.06em]"
                    style={{ color: "var(--pm-ink-muted)" }}
                  >
                    {month.label}
                  </h2>
                </div>
                <div className="flex items-baseline gap-1.5 tabular-nums">
                  <span
                    className="text-[11.5px] font-medium"
                    style={{ color: "var(--pm-ink-muted)" }}
                  >
                    {`${month.count} ·`}
                  </span>
                  <span
                    className="payme-display text-[15px] font-extrabold"
                    style={{ color: "var(--pm-brand)" }}
                  >
                    {formatInrDisplay(month.total)}
                  </span>
                </div>
              </div>

              {/* Day Cards */}
              {month.days.map((day) => (
                <div
                  key={day.dayKey}
                  className="payme-card overflow-hidden"
                  style={{ borderRadius: "24px" }}
                >
                  {/* Day Header with Daily Total */}
                  <div
                    className="flex items-center justify-between gap-2 border-b px-4 py-3"
                    style={{
                      borderColor: "var(--pm-border)",
                      backgroundColor: "rgba(255, 255, 255, 0.02)",
                    }}
                  >
                    <span
                      className="text-[13px] font-semibold"
                      style={{ color: "var(--pm-ink-secondary)" }}
                    >
                      {day.label}
                    </span>
                    <span
                      className="payme-display text-[13.5px] font-bold tabular-nums"
                      style={{ color: "var(--pm-ink)" }}
                    >
                      {`Total ${formatInrDisplay(day.total)}`}
                    </span>
                  </div>

                  {/* Entries inside Day Card */}
                  <ul role="list">
                    <AnimatePresence initial={false}>
                      {day.records.map((record, idx) => {
                        const amountLabel = formatInrDisplay(record.amount);
                        const timeLabel = formatTimeOnly(
                          record.confirmedAt ?? record.createdAt
                        );
                        return (
                          <motion.li
                            key={record.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{
                              opacity: 0,
                              height: 0,
                              transition: { duration: 0.16 },
                            }}
                            className="flex items-center gap-1 pr-1.5"
                            style={{
                              borderTop:
                                idx === 0
                                  ? "none"
                                  : "1px solid var(--pm-border)",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => onReopen(record)}
                              aria-label={`View completed QR for ${amountLabel} from ${record.upiId}`}
                              className="payme-focus flex min-w-0 flex-1 cursor-pointer items-center gap-3.5 px-4 py-3.5 text-left transition-colors"
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "rgba(255, 255, 255, 0.03)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "transparent";
                              }}
                            >
                              <span
                                aria-hidden="true"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                                style={{
                                  backgroundColor: "var(--pm-accent-soft)",
                                  color: "var(--pm-brand)",
                                }}
                              >
                                <CheckCircle2
                                  className="h-[19px] w-[19px]"
                                  strokeWidth={2.2}
                                />
                              </span>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-baseline justify-between gap-2">
                                  <span
                                    className="payme-display text-[17px] font-extrabold tracking-[-0.015em] tabular-nums"
                                    style={{ color: "var(--pm-ink)" }}
                                  >
                                    {amountLabel}
                                  </span>
                                  <span
                                    className="shrink-0 text-[11.5px] font-semibold tabular-nums"
                                    style={{ color: "var(--pm-brand)" }}
                                  >
                                    Completed
                                  </span>
                                </div>
                                <p
                                  className="mt-0.5 truncate text-[12.5px] font-medium"
                                  style={{ color: "var(--pm-ink-muted)" }}
                                >
                                  {`${record.upiId}${timeLabel ? ` · ${timeLabel}` : ""}`}
                                </p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => onDelete(record.id)}
                              aria-label={`Delete ${amountLabel} payment record`}
                              title="Delete record"
                              className="payme-focus flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors"
                              style={{ color: "var(--pm-ink-muted)" }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "var(--pm-danger-soft)";
                                e.currentTarget.style.color =
                                  "var(--pm-danger)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "transparent";
                                e.currentTarget.style.color =
                                  "var(--pm-ink-muted)";
                              }}
                            >
                              <Trash2 className="h-[16px] w-[16px]" />
                            </button>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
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
