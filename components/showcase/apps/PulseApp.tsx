"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Calendar,
  ChevronLeft,
  Heart,
  Home,
  Settings,
  ShieldCheck,
  Waves,
} from "lucide-react";

interface AppScreenProps {
  activeScreen?: number;
  onScreenChange?: (idx: number) => void;
}

interface EcgReading {
  day: string;
  weekday: string;
  bpm: number;
  rrMs: number;
  quality: number;
  status: "High" | "Normal";
  hrv: "Low" | "Balanced";
  hrvNote: string;
  primaryTime: string;
  secondaryBpm: number;
  secondaryTime: string;
  primaryPath: string;
  secondaryPath: string;
  primaryPeakX: string;
  secondaryPeakX: string;
  cardPath: string;
}

const READINGS: EcgReading[] = [
  {
    day: "22",
    weekday: "Sat",
    bpm: 74,
    rrMs: 810,
    quality: 96,
    status: "Normal",
    hrv: "Balanced",
    hrvNote: "48 ms",
    primaryTime: "Oct 22, 9:14 am",
    secondaryBpm: 68,
    secondaryTime: "Oct 22, 11:02 pm",
    primaryPath:
      "M0 46 L40 46 L48 41 L56 46 L72 46 L79 52 L88 12 L96 64 L104 46 L124 46 C133 34 143 34 152 46 L196 46 L204 41 L212 46 L228 46 L235 52 L244 14 L252 62 L260 46 L282 46 C291 34 301 34 310 46 L318 46",
    secondaryPath:
      "M0 46 L52 46 L60 42 L68 46 L86 46 L93 52 L102 18 L110 60 L118 46 L140 46 C149 36 159 36 168 46 L218 46 L226 42 L234 46 L252 46 L259 51 L268 19 L276 59 L284 46 L318 46",
    primaryPeakX: "27.7%",
    secondaryPeakX: "32.1%",
    cardPath:
      "M0 32 L18 32 L24 28 L30 32 L40 32 L44 36 L50 11 L56 45 L61 32 L74 32 C80 24 88 24 94 32 L114 32 L120 28 L126 32 L136 32 L140 36 L146 13 L152 43 L157 32 L170 32 C176 25 184 25 190 32 L210 32",
  },
  {
    day: "23",
    weekday: "Sun",
    bpm: 113,
    rrMs: 530,
    quality: 93,
    status: "High",
    hrv: "Low",
    hrvNote: "24 ms",
    primaryTime: "Oct 23, 10:28 pm",
    secondaryBpm: 85,
    secondaryTime: "Oct 23, 11:21 pm",
    primaryPath:
      "M0 46 L28 46 L36 40 L44 46 L58 46 L65 54 L74 8 L83 66 L91 46 L112 46 C120 33 130 33 138 46 L166 46 L174 40 L182 46 L196 46 L203 53 L212 10 L221 65 L229 46 L252 46 C260 33 270 33 278 46 L318 46",
    secondaryPath:
      "M0 46 L44 46 L54 40 L62 46 L78 46 L86 53 L95 14 L104 63 L112 46 L134 46 C144 33 156 33 166 46 L212 46 L220 41 L228 46 L246 46 L254 52 L263 18 L272 60 L280 46 L318 46",
    primaryPeakX: "23.3%",
    secondaryPeakX: "29.9%",
    cardPath:
      "M0 32 L18 32 L24 27 L30 32 L40 32 L44 37 L50 7 L56 47 L61 32 L74 32 C80 22 88 22 94 32 L114 32 L120 27 L126 32 L136 32 L140 37 L146 9 L152 46 L157 32 L170 32 C176 23 184 23 190 32 L210 32",
  },
  {
    day: "24",
    weekday: "Mon",
    bpm: 78,
    rrMs: 769,
    quality: 97,
    status: "Normal",
    hrv: "Balanced",
    hrvNote: "52 ms",
    primaryTime: "Oct 24, 8:42 am",
    secondaryBpm: 71,
    secondaryTime: "Oct 24, 9:54 pm",
    primaryPath:
      "M0 46 L38 46 L46 41 L54 46 L70 46 L77 52 L86 11 L94 64 L102 46 L124 46 C134 34 146 34 156 46 L198 46 L206 41 L214 46 L230 46 L237 51 L246 15 L254 61 L262 46 L318 46",
    secondaryPath:
      "M0 46 L48 46 L56 42 L64 46 L82 46 L89 51 L98 16 L106 60 L114 46 L136 46 C146 35 156 35 166 46 L216 46 L224 42 L232 46 L250 46 L257 51 L266 19 L274 59 L282 46 L318 46",
    primaryPeakX: "27.0%",
    secondaryPeakX: "30.8%",
    cardPath:
      "M0 32 L18 32 L24 28 L30 32 L40 32 L44 36 L50 10 L56 45 L61 32 L74 32 C80 24 88 24 94 32 L114 32 L120 28 L126 32 L136 32 L140 36 L146 12 L152 44 L157 32 L170 32 C176 24 184 24 190 32 L210 32",
  },
  {
    day: "25",
    weekday: "Tue",
    bpm: 92,
    rrMs: 652,
    quality: 91,
    status: "Normal",
    hrv: "Balanced",
    hrvNote: "41 ms",
    primaryTime: "Oct 25, 6:18 pm",
    secondaryBpm: 76,
    secondaryTime: "Oct 25, 10:40 pm",
    primaryPath:
      "M0 46 L32 46 L40 40 L48 46 L64 46 L71 53 L80 10 L89 65 L97 46 L118 46 C127 33 137 33 146 46 L180 46 L188 41 L196 46 L212 46 L219 52 L228 13 L236 62 L244 46 L266 46 C275 34 285 34 294 46 L318 46",
    secondaryPath:
      "M0 46 L46 46 L54 41 L62 46 L78 46 L86 52 L95 16 L104 61 L112 46 L134 46 C144 34 156 34 166 46 L214 46 L222 41 L230 46 L248 46 L256 52 L265 18 L274 60 L282 46 L318 46",
    primaryPeakX: "25.2%",
    secondaryPeakX: "29.9%",
    cardPath:
      "M0 32 L18 32 L24 27 L30 32 L40 32 L44 37 L50 8 L56 46 L61 32 L74 32 C80 23 88 23 94 32 L114 32 L120 27 L126 32 L136 32 L140 37 L146 10 L152 45 L157 32 L170 32 C176 23 184 23 190 32 L210 32",
  },
  {
    day: "26",
    weekday: "Wed",
    bpm: 69,
    rrMs: 870,
    quality: 98,
    status: "Normal",
    hrv: "Balanced",
    hrvNote: "59 ms",
    primaryTime: "Oct 26, 7:55 am",
    secondaryBpm: 65,
    secondaryTime: "Oct 26, 10:15 pm",
    primaryPath:
      "M0 46 L48 46 L56 42 L64 46 L80 46 L87 51 L96 14 L104 62 L112 46 L136 46 C145 35 155 35 164 46 L214 46 L222 42 L230 46 L246 46 L253 51 L262 16 L270 60 L278 46 L318 46",
    secondaryPath:
      "M0 46 L56 46 L64 42 L72 46 L88 46 L95 51 L104 19 L112 58 L120 46 L144 46 C153 36 163 36 172 46 L224 46 L232 42 L240 46 L256 46 L263 51 L272 20 L280 58 L288 46 L318 46",
    primaryPeakX: "30.2%",
    secondaryPeakX: "32.7%",
    cardPath:
      "M0 32 L18 32 L24 28 L30 32 L40 32 L44 35 L50 12 L56 44 L61 32 L74 32 C80 25 88 25 94 32 L114 32 L120 28 L126 32 L136 32 L140 35 L146 14 L152 43 L157 32 L170 32 C176 25 184 25 190 32 L210 32",
  },
];

export default function PulseApp({
  activeScreen = 0,
  onScreenChange,
}: AppScreenProps) {
  const [selectedDay, setSelectedDay] = useState("23");
  const reading = READINGS.find((r) => r.day === selectedDay) ?? READINGS[1];
  const isHigh = reading.status === "High";

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden text-[#FEFEFE]"
      style={{
        background:
          "radial-gradient(310px 250px at 50% 10%, rgba(177, 18, 22, 0.36) 0%, rgba(93, 3, 4, 0.22) 48%, #060202 84%)",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {activeScreen === 0 ? (
          <motion.div
            key="ecg-results"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col"
          >
            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-[22px] pt-[62px]">
              <button
                type="button"
                aria-label="Open ECG History"
                onClick={() => onScreenChange?.(1)}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.08] text-white transition-transform active:scale-95"
                style={{ backdropFilter: "blur(12px)" }}
              >
                <ChevronLeft className="h-[19px] w-[19px]" strokeWidth={1.8} />
              </button>

              <div className="text-center">
                <p className="text-[19px] font-semibold tracking-[-0.025em] text-white">
                  ECG Results
                </p>
                <p className="mt-[2px] flex items-center justify-center gap-[5px] text-[11.5px] text-white/60">
                  <span className="showcase-live-dot inline-block h-[5px] w-[5px] rounded-full bg-[#E04538]" />
                  Lead I · {reading.primaryTime}
                </p>
              </div>

              <div className="w-[42px]" />
            </div>

            {/* Anatomical 3D Glass Heart + Floating Clinical Heart Rate Card */}
            <div className="relative mx-auto mt-[8px] flex h-[342px] w-full items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[46%] top-[48%] h-[232px] w-[232px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(195,30,24,0.34) 0%, rgba(93,3,4,0.14) 55%, transparent 76%)",
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/showcase/ecg-heart.webp"
                alt="3D anatomical glass heart visualization"
                className="showcase-heartbeat relative z-[1] h-[318px] w-[318px] -translate-x-[16px] object-contain mix-blend-lighten"
                style={{
                  filter: "brightness(1.26) contrast(1.1) saturate(1.18)",
                  maskImage:
                    "radial-gradient(circle at 50% 50%, black 44%, transparent 74%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at 50% 50%, black 44%, transparent 74%)",
                }}
              />

              {/* Crisp White Floating Heart Rate Card with Clinical Grid */}
              <button
                type="button"
                onClick={() => onScreenChange?.(1)}
                className="absolute bottom-[12px] right-[20px] z-10 w-[192px] rounded-[22px] border border-white bg-[#FEFEFE] px-[15px] py-[13px] text-left text-[#0A0808] transition-transform duration-200 active:scale-[0.98]"
                style={{
                  boxShadow: "0 20px 44px rgba(0, 0, 0, 0.56)",
                }}
              >
                <div className="flex items-center justify-between gap-[6px]">
                  <span className="text-[11.5px] font-medium tracking-[-0.01em] text-[#4B4242]">
                    Heart Rate
                  </span>
                  <span
                    className="rounded-full px-[7px] py-[2px] text-[10px] font-semibold"
                    style={{
                      backgroundColor: isHigh ? "#FDEAEA" : "#EAF6EE",
                      color: isHigh ? "#B11216" : "#1B6E3A",
                    }}
                  >
                    {reading.status}
                  </span>
                </div>

                {/* Subtle ECG Paper Grid Behind Live Trace */}
                <div
                  className="relative mt-[8px] overflow-hidden rounded-[10px] bg-[#FCF9F9] px-[4px] py-[2px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(177,18,22,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(177,18,22,0.06) 1px, transparent 1px)",
                    backgroundSize: "12px 12px",
                  }}
                >
                  <svg
                    viewBox="0 0 210 54"
                    className="h-[50px] w-full overflow-visible"
                    fill="none"
                  >
                    <path
                      d={reading.cardPath}
                      stroke="#B11216"
                      strokeOpacity="0.16"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={reading.cardPath}
                      className="showcase-ecg-trace"
                      stroke="#B11216"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div
                  className="mt-[8px] flex items-baseline justify-between"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  <div className="flex items-baseline gap-[4px]">
                    <span className="text-[30px] font-semibold leading-none tracking-[-0.035em] text-[#0A0808]">
                      {reading.bpm}
                    </span>
                    <span className="text-[13px] font-medium text-[#5A5050]">
                      bpm
                    </span>
                  </div>
                  <span className="text-[10.5px] font-medium text-[#7C7171]">
                    25 mm/s
                  </span>
                </div>
              </button>
            </div>

            {/* 2×2 Clinical Metrics Grid */}
            <div className="relative z-10 mt-[10px] grid grid-cols-2 gap-[10px] px-[20px]">
              {/* R–R Interval */}
              <div
                className="flex h-[108px] flex-col justify-between rounded-[22px] border border-white/[0.09] bg-[#150F0F]/82 px-[16px] py-[14px]"
                style={{ backdropFilter: "blur(14px)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-white/65">
                    R–R Interval
                  </span>
                  <Waves className="h-[14px] w-[14px] text-[#BF9E9F]" strokeWidth={1.7} />
                </div>
                <p
                  className="flex items-baseline gap-[4px] leading-none text-white"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  <span className="text-[28px] font-medium tracking-[-0.03em]">
                    {reading.rrMs}
                  </span>
                  <span className="text-[13px] text-white/55">ms</span>
                </p>
              </div>

              {/* Signal Quality */}
              <div
                className="flex h-[108px] flex-col justify-between rounded-[22px] border border-white/[0.09] bg-[#150F0F]/82 px-[16px] py-[14px]"
                style={{ backdropFilter: "blur(14px)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-white/65">
                    Signal Quality
                  </span>
                  <ShieldCheck className="h-[14px] w-[14px] text-[#BF9E9F]" strokeWidth={1.7} />
                </div>
                <div>
                  <p
                    className="flex items-baseline gap-[3px] leading-none text-white"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    <span className="text-[28px] font-medium tracking-[-0.03em]">
                      {reading.quality}
                    </span>
                    <span className="text-[13px] text-white/55">/100</span>
                  </p>
                  <div className="mt-[8px] h-[3.5px] w-full overflow-hidden rounded-full bg-white/[0.1]">
                    <div
                      className="h-full rounded-full bg-[#E04538] transition-all duration-300"
                      style={{ width: `${reading.quality}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Status */}
              <div
                className="flex h-[108px] flex-col justify-between rounded-[22px] border border-white/[0.09] bg-[#150F0F]/82 px-[16px] py-[14px]"
                style={{ backdropFilter: "blur(14px)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-white/65">
                    Rhythm Status
                  </span>
                  <span
                    className="h-[7px] w-[7px] rounded-full"
                    style={{ backgroundColor: isHigh ? "#E04538" : "#42C477" }}
                  />
                </div>
                <div>
                  <p className="text-[26px] font-medium leading-none tracking-[-0.03em] text-white">
                    {reading.status}
                  </p>
                  <p className="mt-[5px] text-[11px] text-white/50">
                    {isHigh ? "Above resting range" : "Sinus rhythm normal"}
                  </p>
                </div>
              </div>

              {/* HRV */}
              <div
                className="flex h-[108px] flex-col justify-between rounded-[22px] border border-white/[0.09] bg-[#150F0F]/82 px-[16px] py-[14px]"
                style={{ backdropFilter: "blur(14px)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium text-white/65">
                    R–R Variability
                  </span>
                  <Activity className="h-[14px] w-[14px] text-[#BF9E9F]" strokeWidth={1.7} />
                </div>
                <div>
                  <p className="text-[26px] font-medium leading-none tracking-[-0.03em] text-white">
                    {reading.hrv}
                  </p>
                  <p
                    className="mt-[5px] text-[11px] text-white/50"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    RMSSD · {reading.hrvNote}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="ecg-history"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col"
          >
            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-[22px] pt-[62px]">
              <button
                type="button"
                aria-label="Back to ECG Results"
                onClick={() => onScreenChange?.(0)}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.08] text-white transition-transform active:scale-95"
                style={{ backdropFilter: "blur(12px)" }}
              >
                <ChevronLeft className="h-[19px] w-[19px]" strokeWidth={1.8} />
              </button>

              <div className="text-center">
                <p className="text-[19px] font-semibold tracking-[-0.025em] text-white">
                  History
                </p>
                <p className="mt-[2px] text-[11.5px] text-white/60">
                  October readings · Aryan
                </p>
              </div>

              <div className="w-[42px]" />
            </div>

            {/* Interactive 5-Day Selector */}
            <div className="mt-[24px] flex items-start justify-between gap-[6px] px-[20px]">
              {READINGS.map((r) => {
                const active = selectedDay === r.day;
                const dotColor = r.status === "High" ? "#E04538" : "#42C477";
                return (
                  <button
                    key={r.day}
                    type="button"
                    onClick={() => setSelectedDay(r.day)}
                    className="flex flex-col items-center gap-[7px] transition-transform active:scale-95"
                  >
                    <span
                      className={`relative flex h-[54px] w-[54px] flex-col items-center justify-center rounded-full text-[16px] font-semibold transition-colors duration-200 ${
                        active
                          ? "bg-white text-[#0A0808]"
                          : "border border-white/[0.1] bg-white/[0.07] text-white/80 hover:bg-white/[0.12]"
                      }`}
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {r.day}
                      <span
                        className="mt-[2px] h-[4px] w-[4px] rounded-full"
                        style={{
                          backgroundColor: active ? dotColor : `${dotColor}99`,
                        }}
                      />
                    </span>
                    <span
                      className={`text-[11.5px] ${
                        active ? "font-semibold text-white" : "text-white/50"
                      }`}
                    >
                      {r.weekday}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stacked Clinical ECG Strip Cards */}
            <div className="mt-[22px] space-y-[14px] px-[20px]">
              {[
                {
                  status: reading.status,
                  time: reading.primaryTime,
                  bpm: reading.bpm,
                  rr: `${reading.rrMs} ms`,
                  quality: `${reading.quality}%`,
                  path: reading.primaryPath,
                  peakX: reading.primaryPeakX,
                  isAlert: reading.status === "High",
                },
                {
                  status: "Normal" as const,
                  time: reading.secondaryTime,
                  bpm: reading.secondaryBpm,
                  rr: `${Math.round(60000 / reading.secondaryBpm)} ms`,
                  quality: "95%",
                  path: reading.secondaryPath,
                  peakX: reading.secondaryPeakX,
                  isAlert: false,
                },
              ].map((card, i) => (
                <button
                  key={`${reading.day}-${i}`}
                  type="button"
                  onClick={() => onScreenChange?.(0)}
                  className="block w-full overflow-hidden rounded-[24px] border border-white/[0.09] px-[16px] pb-[14px] pt-[15px] text-left transition-colors hover:border-white/[0.18]"
                  style={{
                    background: card.isAlert
                      ? "linear-gradient(155deg, rgba(132, 18, 16, 0.44) 0%, rgba(16, 9, 9, 0.94) 76%)"
                      : "linear-gradient(155deg, rgba(32, 22, 22, 0.85) 0%, rgba(12, 9, 9, 0.96) 84%)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-[7px]">
                      <span
                        className="h-[6.5px] w-[6.5px] rounded-full"
                        style={{
                          backgroundColor: card.isAlert ? "#E04538" : "#42C477",
                        }}
                      />
                      <span className="text-[13.5px] font-semibold text-white">
                        {card.status}
                      </span>
                    </div>
                    <span className="text-[12px] text-white/55">
                      {card.time}
                    </span>
                  </div>

                  {/* Clinical Grid + Peak Marker Line */}
                  <div
                    className="relative mt-[14px] rounded-[14px] border border-white/[0.05] bg-black/30 px-[6px] pb-[8px] pt-[24px]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  >
                    {/* Callout Pinned Directly to Peak X */}
                    <div
                      className="pointer-events-none absolute top-[6px] flex -translate-x-1/2 flex-col items-center"
                      style={{ left: card.peakX }}
                    >
                      <span
                        className="whitespace-nowrap rounded-full bg-white px-[9px] py-[2.5px] text-[10.5px] font-semibold text-[#0A0808]"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {card.bpm} bpm
                      </span>
                      <span className="h-[14px] w-[1px] bg-white/40" />
                    </div>

                    <svg
                      viewBox="0 0 318 76"
                      className="h-[76px] w-full overflow-visible"
                      fill="none"
                    >
                      <path
                        d={card.path}
                        stroke={card.isAlert ? "#E04538" : "#BF9E9F"}
                        strokeOpacity="0.22"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d={card.path}
                        className="showcase-ecg-trace"
                        stroke={card.isAlert ? "#E04538" : "#F5D0D2"}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <div
                      className="mt-[4px] flex justify-between px-[4px] text-[10px] text-white/35"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      <span>0s</span>
                      <span>1s</span>
                      <span>2s</span>
                      <span>3s</span>
                      <span>4s</span>
                    </div>
                  </div>

                  {/* Secondary Reading Stats */}
                  <div
                    className="mt-[10px] flex items-center justify-between text-[11.5px] text-white/55"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    <span>R–R {card.rr}</span>
                    <span>Quality {card.quality}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared Floating Pill Dock */}
      <div
        className="absolute bottom-[26px] left-1/2 z-20 flex h-[60px] -translate-x-1/2 items-center gap-[6px] rounded-full border border-white/[0.1] bg-[#181212]/90 px-[7px]"
        style={{
          backdropFilter: "blur(18px)",
          boxShadow: "0 16px 34px rgba(0,0,0,0.62)",
        }}
      >
        <button
          type="button"
          aria-label="Home"
          onClick={() => onScreenChange?.(0)}
          className="flex h-[46px] w-[46px] items-center justify-center rounded-full text-white/55 transition-colors hover:text-white"
        >
          <Home className="h-[19px] w-[19px]" strokeWidth={1.7} />
        </button>
        <button
          type="button"
          aria-label="ECG Results"
          onClick={() => onScreenChange?.(0)}
          className={`flex h-[46px] w-[46px] items-center justify-center rounded-full transition-colors duration-200 ${
            activeScreen === 0
              ? "bg-white text-[#0A0808]"
              : "text-white/55 hover:text-white"
          }`}
        >
          <Heart className="h-[19px] w-[19px]" strokeWidth={1.8} />
        </button>
        <button
          type="button"
          aria-label="History"
          onClick={() => onScreenChange?.(1)}
          className={`flex h-[46px] w-[46px] items-center justify-center rounded-full transition-colors duration-200 ${
            activeScreen === 1
              ? "bg-white text-[#0A0808]"
              : "text-white/55 hover:text-white"
          }`}
        >
          <Calendar className="h-[19px] w-[19px]" strokeWidth={1.8} />
        </button>
        <button
          type="button"
          aria-label="Settings"
          className="flex h-[46px] w-[46px] items-center justify-center rounded-full text-white/55 transition-colors hover:text-white"
        >
          <Settings className="h-[19px] w-[19px]" strokeWidth={1.7} />
        </button>
      </div>
    </div>
  );
}
