"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Bell,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  Delete,
  Home,
  Layers,
  LayoutGrid,
  MessageCircle,
  Music,
  Play,
  QrCode,
  RefreshCw,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Tv,
  Utensils,
} from "lucide-react";

interface AppScreenProps {
  activeScreen?: number;
  onScreenChange?: (idx: number) => void;
}

const DOT_MATRIX = [
  4, 6, 3, 7, 5, 8, 9, 10, 6, 5, 7, 9, 10, 8, 6, 5, 8, 9, 10, 7, 6, 8, 5, 4,
];

const KEYPAD = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"];

const RECIPIENTS = [
  { id: "riya", name: "Riya", initials: "RS", bg: "#F4E1E7", ink: "#6B263B" },
  { id: "kabir", name: "Kabir", initials: "KM", bg: "#E1EBF4", ink: "#1E4366" },
  { id: "dev", name: "Dev", initials: "DP", bg: "#E6EFE2", ink: "#2A5423" },
];

const TRANSACTIONS = [
  {
    Icon: ShoppingBag,
    name: "Roastway Cafe",
    time: "Today, 9:12 AM",
    amt: "−₹1,129",
    chipBg: "#F5EEE4",
    chipInk: "#734B1F",
  },
  {
    Icon: Sparkles,
    name: "Cloud Suite",
    time: "Today, 8:15 AM",
    amt: "−₹3,999",
    chipBg: "#ECEAF8",
    chipInk: "#433490",
  },
  {
    Icon: Play,
    name: "Media Studio",
    time: "12 Aug, 10:26 PM",
    amt: "−₹999",
    chipBg: "#FAE8ED",
    chipInk: "#8F2A4A",
  },
  {
    Icon: Tv,
    name: "Cinema Pass",
    time: "11 Aug, 7:13 PM",
    amt: "−₹649",
    chipBg: "#E6F0FA",
    chipInk: "#1C5394",
  },
];

export default function KuberApp({
  activeScreen = 1,
  onScreenChange,
}: AppScreenProps) {
  const [amount, setAmount] = useState("18,109");
  const [recipient, setRecipient] = useState("riya");
  const [sent, setSent] = useState(false);
  const [hoverCol, setHoverCol] = useState<number | null>(12);
  const [period, setPeriod] = useState<"Month" | "Week">("Month");

  const selectedRecipient =
    RECIPIENTS.find((r) => r.id === recipient) ?? RECIPIENTS[0];

  const handleKey = (key: string) => {
    setSent(false);
    setAmount((prev) => {
      const raw = prev.replace(/,/g, "");
      if (key === "del") {
        const sliced = raw.slice(0, -1) || "0";
        const num = Number(sliced);
        return Number.isFinite(num) ? num.toLocaleString("en-IN") : sliced;
      }
      if (key === "." || raw.length >= 6) return prev;
      const next = raw === "0" ? key : raw + key;
      const num = Number(next);
      return Number.isFinite(num) ? num.toLocaleString("en-IN") : next;
    });
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F5F5F7] text-[#1D2025]">
      <AnimatePresence mode="wait" initial={false}>
        {/* Screen 0: Transfer money */}
        {activeScreen === 0 && (
          <motion.div
            key="fin-transfer"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col justify-between bg-[#F5F5F7] px-[22px] pb-[32px] pt-[62px]"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Back to overview"
                  onClick={() => onScreenChange?.(1)}
                  className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-black/[0.04] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-transform active:scale-95"
                >
                  <ChevronLeft className="h-[19px] w-[19px]" strokeWidth={1.8} />
                </button>
                <span className="text-[17px] font-semibold tracking-[-0.02em]">
                  Transfer money
                </span>
                <button
                  type="button"
                  aria-label="Reset amount"
                  onClick={() => {
                    setAmount("18,109");
                    setSent(false);
                  }}
                  className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-black/[0.04] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-transform active:scale-95"
                >
                  <RefreshCw className="h-[16px] w-[16px]" strokeWidth={1.8} />
                </button>
              </div>

              {/* Recipients */}
              <p className="mt-[26px] text-[13px] font-medium text-[#70757D]">
                Recipient ·{" "}
                <span className="font-semibold text-[#1D2025]">
                  {selectedRecipient.name}
                </span>
              </p>
              <div className="mt-[12px] flex items-center gap-[12px]">
                <button
                  type="button"
                  aria-label="Search recipient"
                  className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-[20px] border border-black/[0.04] bg-white text-[#1D2025]"
                >
                  <Search className="h-[20px] w-[20px]" strokeWidth={1.7} />
                </button>
                {RECIPIENTS.map((r) => {
                  const active = recipient === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      aria-label={`Select ${r.name}`}
                      onClick={() => {
                        setRecipient(r.id);
                        setSent(false);
                      }}
                      className={`flex h-[62px] w-[62px] shrink-0 flex-col items-center justify-center rounded-[20px] text-[17px] font-semibold transition-all duration-200 ${
                        active ? "ring-2 ring-[#1D2025] ring-offset-2 ring-offset-[#F5F5F7]" : ""
                      }`}
                      style={{ backgroundColor: r.bg, color: r.ink }}
                    >
                      {r.initials}
                    </button>
                  );
                })}
              </div>

              {/* Amount Display */}
              <p className="mt-[34px] text-[13px] font-medium text-[#70757D]">
                Amount (INR)
              </p>
              <div
                className="mt-[6px] flex items-baseline text-[42px] font-medium leading-none tracking-[-0.04em]"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                <span>₹{amount}</span>
                <span className="text-[#9499A1]">.</span>
                <span className="showcase-caret mx-[1px] inline-block h-[36px] w-[2px] self-center bg-[#1D2025]" />
                <span className="text-[#A4A8AE]">00</span>
              </div>
              <p className="mt-[8px] text-[12px] text-[#7D828A]">
                Available · ₹4,82,650.22
              </p>
            </div>

            {/* Keypad + CTA */}
            <div className="space-y-[14px]">
              <div className="grid grid-cols-3 gap-[9px]">
                {KEYPAD.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleKey(k)}
                    className="flex h-[60px] items-center justify-center rounded-[18px] border border-black/[0.03] bg-white text-[22px] font-normal text-[#1D2025] shadow-[0_1px_4px_rgba(0,0,0,0.025)] transition-transform active:scale-95 hover:bg-[#FAFAFC]"
                  >
                    {k === "del" ? (
                      <Delete className="h-[20px] w-[20px]" strokeWidth={1.7} />
                    ) : (
                      k
                    )}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSent((v) => !v)}
                className="flex h-[58px] w-full items-center justify-center gap-[8px] rounded-full bg-[#1D2025] text-[15.5px] font-semibold text-white transition-transform active:scale-[0.98]"
              >
                {sent ? (
                  <>
                    <Check className="h-[18px] w-[18px]" strokeWidth={2.3} />
                    Sent ₹{amount} to {selectedRecipient.name}
                  </>
                ) : (
                  `Send ₹${amount} to ${selectedRecipient.name}`
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 1: Home / Balance & Transactions */}
        {activeScreen === 1 && (
          <motion.div
            key="fin-home"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-[#F5F5F7] px-[20px] pt-[60px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[11px]">
                <div className="h-[42px] w-[42px] overflow-hidden rounded-full bg-[#DDDCE0]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/aryan-chaudhary.jpg"
                    alt="Aryan Chaudhary"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11.5px] text-[#7D828A]">Welcome back,</p>
                  <p className="text-[15.5px] font-semibold tracking-[-0.02em]">
                    Aryan Chaudhary
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Notifications"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-black/[0.04] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
              >
                <Bell className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </button>
            </div>

            {/* Restrained Warm Peach–Rose Balance Card — Properly Sized Single-Line Numerals */}
            <div
              className="relative mt-[18px] h-[176px] overflow-hidden rounded-[26px] p-[20px] text-[#1D2025]"
              style={{
                background:
                  "radial-gradient(220px 180px at 88% 82%, rgba(228,160,145,0.82) 0%, transparent 70%), radial-gradient(220px 180px at 14% 18%, rgba(235,204,186,0.9) 0%, transparent 70%), linear-gradient(135deg, #F0D9CE 0%, #E7BDD0 58%, #CFC4DC 100%)",
                boxShadow: "0 12px 30px -12px rgba(172, 80, 125, 0.25)",
              }}
            >
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[13px] font-medium text-[#1D2025]/70">
                      Total balance
                    </span>
                    <p
                      className="mt-[2px] text-[11px] font-medium text-[#1D2025]/55"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      Main account · •••• 4821
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onScreenChange?.(2)}
                    className="flex items-center gap-[4px] rounded-full bg-white/92 px-[12px] py-[6px] text-[12px] font-medium shadow-sm"
                  >
                    INR <ChevronDown className="h-[12px] w-[12px]" />
                  </button>
                </div>

                <div>
                  <p
                    className="whitespace-nowrap text-[35px] font-semibold leading-none tracking-[-0.035em] text-[#1D2025]"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    ₹4,82,650
                    <span className="text-[22px] font-normal text-[#1D2025]/55">
                      .22
                    </span>
                  </p>
                  <p className="mt-[8px] inline-flex items-center gap-[4px] rounded-full bg-white/55 px-[9px] py-[3px] text-[11px] font-semibold text-[#235B39]">
                    ↑ 8.4% this month
                  </p>
                </div>
              </div>
            </div>

            {/* Labeled 4-Column Quick Actions */}
            <div className="mt-[14px] grid grid-cols-4 gap-[9px]">
              {[
                { label: "Send", Icon: ArrowUpRight, dark: true, target: 0 },
                { label: "Request", Icon: ArrowDownLeft, dark: false, target: 0 },
                { label: "Scan", Icon: QrCode, dark: false, target: 2 },
                { label: "More", Icon: LayoutGrid, dark: false, target: 2 },
              ].map(({ label, Icon, dark, target }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => onScreenChange?.(target)}
                  className={`flex h-[64px] flex-col items-center justify-center gap-[5px] rounded-[18px] text-[11px] font-medium transition-transform active:scale-95 ${
                    dark
                      ? "bg-[#1D2025] text-white"
                      : "border border-black/[0.04] bg-white text-[#1D2025] shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                  }`}
                >
                  <Icon className="h-[17px] w-[17px]" strokeWidth={1.8} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Transactions Sheet — Properly Cleared Above Floating Dock */}
            <div className="mt-[14px] flex-1 rounded-t-[26px] bg-white px-[18px] pb-[98px] pt-[15px]">
              <div className="mb-[6px] flex items-center justify-between">
                <span className="text-[17px] font-semibold tracking-[-0.02em]">
                  Transactions
                </span>
                <button
                  type="button"
                  onClick={() => onScreenChange?.(2)}
                  className="text-[12.5px] font-medium text-[#7D828A]"
                >
                  View all
                </button>
              </div>

              <div className="divide-y divide-[#F0F1F4]">
                {TRANSACTIONS.map(
                  ({ Icon, name, time, amt, chipBg, chipInk }) => (
                    <div
                      key={name}
                      className="flex items-center justify-between py-[10px]"
                    >
                      <div className="flex items-center gap-[12px]">
                        <span
                          className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[14px]"
                          style={{ backgroundColor: chipBg, color: chipInk }}
                        >
                          <Icon className="h-[17px] w-[17px]" strokeWidth={1.8} />
                        </span>
                        <div>
                          <p className="text-[14px] font-semibold leading-tight text-[#1D2025]">
                            {name}
                          </p>
                          <p className="mt-[2px] text-[11.5px] text-[#8E939A]">
                            {time}
                          </p>
                        </div>
                      </div>
                      <span
                        className="text-[14px] font-semibold text-[#1D2025]"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {amt}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Screen 2: Analytics */}
        {activeScreen === 2 && (
          <motion.div
            key="fin-analytics"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-[#F5F5F7] px-[20px] pb-[98px] pt-[62px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label="Back to home"
                onClick={() => onScreenChange?.(1)}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-black/[0.04] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              >
                <ChevronLeft className="h-[19px] w-[19px]" strokeWidth={1.8} />
              </button>
              <span className="text-[17px] font-semibold">Analytics</span>
              <button
                type="button"
                aria-label="Toggle period"
                onClick={() =>
                  setPeriod((p) => (p === "Month" ? "Week" : "Month"))
                }
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-black/[0.04] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              >
                <RefreshCw className="h-[16px] w-[16px]" strokeWidth={1.8} />
              </button>
            </div>

            {/* Spend Summary */}
            <div className="mt-[22px] flex items-end justify-between">
              <div>
                <p className="text-[13px] text-[#7D828A]">Total expenses</p>
                <p
                  className="mt-[4px] text-[36px] font-semibold leading-none tracking-[-0.04em]"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {period === "Month" ? "₹37,129" : "₹9,840"}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setPeriod((p) => (p === "Month" ? "Week" : "Month"))
                }
                className="flex h-[36px] items-center gap-[4px] rounded-full bg-[#1D2025] px-[14px] text-[12.5px] font-medium text-white"
              >
                {period} <ChevronDown className="h-[12px] w-[12px]" />
              </button>
            </div>

            {/* Interactive Dot-Matrix Card */}
            <div className="mt-[18px] rounded-[24px] border border-black/[0.04] bg-white p-[16px]">
              <div className="mb-[8px] flex items-center justify-between text-[11.5px] text-[#7D828A]">
                <span>Daily spending</span>
                <span
                  className="rounded-full bg-[#F5F5F7] px-[8px] py-[2px] font-semibold text-[#1D2025]"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {hoverCol !== null
                    ? `${hoverCol + 1} Aug · ₹${(hoverCol * 190 + 620).toLocaleString("en-IN")}`
                    : "Tap column"}
                </span>
              </div>

              <div className="flex h-[126px] items-end justify-between gap-[3px]">
                {DOT_MATRIX.map((rawCount, colIdx) => {
                  const count =
                    period === "Month"
                      ? rawCount
                      : Math.max(2, (rawCount + 3) % 10);
                  const isActive = hoverCol === colIdx;
                  return (
                    <button
                      key={colIdx}
                      type="button"
                      aria-label={`August ${colIdx + 1}`}
                      onMouseEnter={() => setHoverCol(colIdx)}
                      onClick={() => setHoverCol(colIdx)}
                      className="flex flex-col-reverse items-center gap-[4px] py-[2px]"
                    >
                      {Array.from({ length: count }).map((_, rowIdx) => (
                        <span
                          key={rowIdx}
                          className="h-[5px] w-[5px] rounded-full transition-colors duration-150"
                          style={{
                            backgroundColor: isActive ? "#AC507D" : "#292D32",
                            opacity: isActive ? 1 : 0.72,
                          }}
                        />
                      ))}
                    </button>
                  );
                })}
              </div>

              <div
                className="mt-[8px] flex justify-between text-[10.5px] text-[#8E939A]"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                <span>1 Aug</span>
                <span>10 Aug</span>
                <span>20 Aug</span>
                <span>30 Aug</span>
              </div>
            </div>

            {/* Calmer Refined 2×2 Category Breakdown */}
            <div className="mt-[14px] grid flex-1 grid-cols-2 gap-[10px]">
              {[
                {
                  label: "Food",
                  pct: "34%",
                  amt: "₹12,624",
                  Icon: Utensils,
                  bg: "linear-gradient(145deg, #ECE8DA 0%, #DDD3B6 100%)",
                },
                {
                  label: "Transport",
                  pct: "21%",
                  amt: "₹7,797",
                  Icon: Car,
                  bg: "linear-gradient(145deg, #F4DBD5 0%, #E4A091 100%)",
                },
                {
                  label: "Media",
                  pct: "12%",
                  amt: "₹4,455",
                  Icon: Music,
                  bg: "linear-gradient(145deg, #E2E6EE 0%, #C6CEDA 100%)",
                },
                {
                  label: "Other",
                  pct: "33%",
                  amt: "₹12,253",
                  Icon: Layers,
                  bg: "linear-gradient(145deg, #E8E1EE 0%, #CFC0DB 100%)",
                },
              ].map(({ label, pct, amt, Icon, bg }) => (
                <div
                  key={label}
                  className="flex flex-col justify-between rounded-[22px] p-[15px] text-[#1D2025]"
                  style={{ background: bg }}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-[6px] text-[13px] font-semibold">
                      <Icon className="h-[14px] w-[14px]" strokeWidth={1.9} />
                      {label}
                    </span>
                    <span
                      className="text-[11px] font-medium text-[#1D2025]/65"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {amt}
                    </span>
                  </div>
                  <p
                    className="text-[36px] font-semibold leading-none tracking-[-0.04em]"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {pct}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared Floating Dock on Home & Analytics */}
      {activeScreen !== 0 && (
        <div
          className="absolute bottom-[26px] left-1/2 z-20 flex h-[58px] -translate-x-1/2 items-center gap-[6px] rounded-full bg-[#1D2025] px-[7px]"
          style={{ boxShadow: "0 14px 30px rgba(0,0,0,0.24)" }}
        >
          <button
            type="button"
            aria-label="Home"
            onClick={() => onScreenChange?.(1)}
            className={`flex h-[44px] w-[44px] items-center justify-center rounded-full transition-colors duration-200 ${
              activeScreen === 1 ? "bg-white text-[#1D2025]" : "text-[#A0A4AA]"
            }`}
          >
            <Home className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Analytics"
            onClick={() => onScreenChange?.(2)}
            className={`flex h-[44px] w-[44px] items-center justify-center rounded-full transition-colors duration-200 ${
              activeScreen === 2 ? "bg-white text-[#1D2025]" : "text-[#A0A4AA]"
            }`}
          >
            <BarChart3 className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Transfer"
            onClick={() => onScreenChange?.(0)}
            className="flex h-[44px] w-[44px] items-center justify-center rounded-full text-[#A0A4AA] hover:text-white"
          >
            <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Settings"
            className="flex h-[44px] w-[44px] items-center justify-center rounded-full text-[#A0A4AA] hover:text-white"
          >
            <Settings className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
        </div>
      )}
    </div>
  );
}
