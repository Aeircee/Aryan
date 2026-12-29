"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Brain,
  Calendar,
  Check,
  Clock,
  Droplets,
  Heart,
  Home,
  Star,
  User,
  Wind,
} from "lucide-react";

interface AppScreenProps {
  activeScreen?: number;
  onScreenChange?: (idx: number) => void;
}

const ORGANS = [
  {
    id: "brain",
    label: "Brain",
    Icon: Brain,
    metric: "Focus Index",
    value: "86",
    unit: "/100",
    note: "Low cognitive load",
    accent: "#6D28D9",
    img: "/showcase/organ-brain.webp",
    path: "M0 30 C36 22, 68 14, 104 20 C140 26, 178 12, 214 18 C248 24, 276 14, 300 12",
  },
  {
    id: "heart",
    label: "Heart",
    Icon: Heart,
    metric: "Resting Heart Rate",
    value: "74",
    unit: "bpm",
    note: "Normal sinus rhythm",
    accent: "#E11D48",
    img: "/showcase/heart-red-3d.webp",
    path: "M0 30 L34 30 L42 25 L50 30 L68 30 L76 10 L84 40 L92 30 L124 30 L132 24 L140 30 L164 30 L172 12 L180 39 L188 30 L226 30 L236 11 L246 39 L254 30 L300 30",
  },
  {
    id: "lungs",
    label: "Lungs",
    Icon: Wind,
    metric: "Oxygen Saturation (SpO₂)",
    value: "97",
    unit: "%",
    note: "Optimal respiratory flow",
    accent: "#174EC9",
    img: "/showcase/lungs-3d.webp",
    path: "M0 32 C34 18, 62 34, 96 22 C132 10, 168 30, 206 18 C236 10, 266 22, 300 16",
  },
  {
    id: "vitals",
    label: "Vitals",
    Icon: Activity,
    metric: "Metabolic Balance",
    value: "92",
    unit: "%",
    note: "Steady hydration today",
    accent: "#0D9488",
    img: "/showcase/organ-stomach.webp",
    path: "M0 28 C44 26, 86 16, 128 20 C168 24, 212 10, 256 14 C274 16, 288 18, 300 16",
  },
  {
    id: "sleep",
    label: "Recovery",
    Icon: BedDouble,
    metric: "Renal & Fluid Score",
    value: "88",
    unit: "%",
    note: "Well rested · 7h 40m",
    accent: "#C2410C",
    img: "/showcase/organ-kidney.webp",
    path: "M0 34 C38 30, 74 18, 114 22 C152 26, 194 12, 234 16 C262 20, 282 14, 300 12",
  },
] as const;

const DAYS = [
  { d: "Mon", n: "10" },
  { d: "Tue", n: "11" },
  { d: "Wed", n: "12" },
  { d: "Thu", n: "13" },
  { d: "Fri", n: "14" },
];

const TIMES = ["9:00", "10:00", "11:00", "12:00", "16:00"];

export default function VitalsApp({
  activeScreen = 0,
  onScreenChange,
}: AppScreenProps) {
  const [organId, setOrganId] = useState<(typeof ORGANS)[number]["id"]>("lungs");
  const [day, setDay] = useState("12");
  const [time, setTime] = useState("12:00");
  const [mode, setMode] = useState<"book" | "upcoming">("book");
  const [booked, setBooked] = useState(false);

  const activeOrgan = ORGANS.find((o) => o.id === organId) ?? ORGANS[2];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F4F5F7] text-[#111827]">
      <AnimatePresence mode="wait" initial={false}>
        {/* Screen 0: Health Dashboard — Crisp 3D Blue Lungs + Clean Metric Hierarchy */}
        {activeScreen === 0 && (
          <motion.div
            key="med-overview"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-full flex-col bg-[#F4F5F7] px-[20px] pb-[96px] pt-[60px]"
          >
            {/* Greeting */}
            <div className="text-center">
              <p className="inline-flex items-center justify-center gap-[8px] text-[26px] font-semibold tracking-[-0.03em] text-[#0F172A]">
                <span>Hello,</span>
                <span className="inline-block h-[30px] w-[30px] overflow-hidden rounded-[10px] ring-1 ring-black/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/aryan-chaudhary.jpg"
                    alt="Aryan"
                    className="h-full w-full object-cover"
                  />
                </span>
                <span>Aryan</span>
              </p>
              <p className="mt-[3px] text-[13px] text-[#64748B]">
                How is your body doing today?
              </p>
            </div>

            {/* Interactive 5-Organ Selector Strip */}
            <div className="mt-[16px] flex items-center justify-between px-[6px]">
              {ORGANS.map(({ id, label, Icon, accent }) => {
                const active = organId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    onClick={() => setOrganId(id)}
                    className={`flex h-[48px] w-[48px] items-center justify-center rounded-full border transition-all duration-200 ${
                      active
                        ? "border-transparent bg-white shadow-[0_6px_16px_rgba(15,23,42,0.1)]"
                        : "border-white/70 bg-white/60 text-[#64748B] hover:bg-white"
                    }`}
                    style={active ? { color: accent } : undefined}
                  >
                    <Icon className="h-[20px] w-[20px]" strokeWidth={1.8} />
                  </button>
                );
              })}
            </div>

            {/* Crisp High-Res 3D Organ Centerpiece */}
            <div className="relative my-[6px] flex h-[252px] items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={activeOrgan.id}
                  src={activeOrgan.img}
                  alt={activeOrgan.label}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="h-[244px] w-[244px] object-contain"
                />
              </AnimatePresence>
            </div>

            {/* Primary Health Metric Card */}
            <div className="rounded-[22px] border border-white bg-white/95 px-[17px] pb-[13px] pt-[14px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[8px]">
                  <span
                    className="flex h-[28px] w-[28px] items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: activeOrgan.accent }}
                  >
                    <Droplets className="h-[14px] w-[14px]" strokeWidth={2} />
                  </span>
                  <span className="text-[13px] font-semibold text-[#0F172A]">
                    {activeOrgan.metric}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#64748B]">
                  Today
                </span>
              </div>

              <div className="mt-[8px] flex items-end justify-between gap-[12px]">
                <svg viewBox="0 0 300 48" className="h-[40px] flex-1" fill="none">
                  <path
                    d={`${activeOrgan.path} L300 48 L0 48 Z`}
                    fill={activeOrgan.accent}
                    fillOpacity="0.1"
                  />
                  <path
                    d={activeOrgan.path}
                    stroke={activeOrgan.accent}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
                <div
                  className="flex items-baseline gap-[2px] whitespace-nowrap"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  <span className="text-[34px] font-semibold leading-none tracking-[-0.035em] text-[#0F172A]">
                    {activeOrgan.value}
                  </span>
                  <span className="text-[14px] font-medium text-[#64748B]">
                    {activeOrgan.unit}
                  </span>
                </div>
              </div>
              <p className="mt-[6px] text-[11.5px] text-[#64748B]">
                {activeOrgan.note}
              </p>
            </div>

            {/* Secondary Metric Bento Grid */}
            <div className="mt-[10px] grid flex-1 grid-cols-2 gap-[10px]">
              <div className="flex flex-col justify-between rounded-[22px] border border-white bg-white/95 p-[13px] shadow-[0_6px_18px_rgba(15,23,42,0.04)]">
                <div className="flex items-center gap-[7px]">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#E8F1FD] text-[#174EC9]">
                    <Wind className="h-[13px] w-[13px]" strokeWidth={1.9} />
                  </span>
                  <span className="text-[12px] font-semibold leading-tight text-[#0F172A]">
                    Breathing
                  </span>
                </div>
                <div className="mt-[8px] flex h-[40px] items-end justify-between gap-[5px] px-[2px]">
                  {[0.55, 0.85, 0.45, 0.72, 0.92, 0.65, 0.88].map((h, i) => (
                    <span
                      key={i}
                      className="w-[8px] rounded-full bg-[#174EC9]"
                      style={{
                        height: `${h * 38}px`,
                        opacity: 0.4 + h * 0.6,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[22px] border border-white bg-white/95 p-[13px] shadow-[0_6px_18px_rgba(15,23,42,0.04)]">
                <div className="flex items-center gap-[7px]">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#EAF4F6] text-[#3C96B1]">
                    <BedDouble className="h-[13px] w-[13px]" strokeWidth={1.9} />
                  </span>
                  <span className="text-[12px] font-semibold leading-tight text-[#0F172A]">
                    Sleep Cycle
                  </span>
                </div>
                <div className="mt-[8px] flex h-[40px] items-center justify-between gap-[4px] px-[2px]">
                  {[12, 32, 18, 12, 26, 36, 20].map((h, i) => (
                    <span
                      key={i}
                      className="w-[8px] rounded-full"
                      style={{
                        height: h,
                        backgroundColor: i % 2 === 0 ? "#A9D3DE" : "#3C96B1",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Screen 1: Rebuilt Real React Onboarding — Crisp 3D Organs + Single Clean CTA */}
        {activeScreen === 1 && (
          <motion.div
            key="med-onboarding"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-white px-[28px]"
          >
            {/* Intentional Balanced 3D Organ Framing — True Transparent Alpha WebPs */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/organ-brain.webp"
              alt=""
              className="pointer-events-none absolute -left-[34px] top-[58px] h-[176px] w-[176px] -rotate-[8deg] object-contain"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/lungs-3d.webp"
              alt=""
              className="pointer-events-none absolute -right-[38px] top-[78px] h-[182px] w-[182px] rotate-[6deg] object-contain"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/heart-red-3d.webp"
              alt=""
              className="pointer-events-none absolute -left-[30px] bottom-[84px] h-[174px] w-[174px] -rotate-[6deg] object-contain"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/organ-stomach.webp"
              alt=""
              className="pointer-events-none absolute bottom-[22px] left-1/2 h-[146px] w-[146px] -translate-x-1/2 object-contain"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/showcase/organ-kidney.webp"
              alt=""
              className="pointer-events-none absolute -right-[34px] bottom-[96px] h-[156px] w-[156px] rotate-[8deg] object-contain"
            />

            {/* Single Clean Typography & Button Hierarchy — ZERO Overlapping CTAs */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="rounded-full bg-[#EFF4FF] px-[12px] py-[4px] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#174EC9]">
                Vitals Care
              </span>
              <h2 className="mt-[12px] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0F172A]">
                All-in-one
                <br />
                healthcare app
              </h2>
              <p className="mt-[10px] max-w-[230px] text-[13.5px] leading-[1.45] text-[#64748B]">
                Monitor vitals, understand your organs, and book trusted doctors.
              </p>

              <button
                type="button"
                onClick={() => onScreenChange?.(2)}
                className="mt-[24px] inline-flex h-[52px] items-center gap-[8px] rounded-full bg-[#0F172A] px-[28px] text-[15px] font-semibold text-white shadow-[0_12px_24px_-10px_rgba(15,23,42,0.45)] transition-transform active:scale-[0.97]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-[16px] w-[16px]" strokeWidth={2} />
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 2: Clean Appointments Booking */}
        {activeScreen === 2 && (
          <motion.div
            key="med-appointments"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-[#F4F5F7] px-[20px] pb-[96px] pt-[60px]"
          >
            <div className="text-center">
              <p className="text-[26px] font-semibold tracking-[-0.03em] text-[#0F172A]">
                Appointments
              </p>
              <p className="mt-[3px] text-[13px] text-[#64748B]">
                Choose a specialist and time
              </p>

              <div className="mx-auto mt-[16px] inline-flex h-[42px] items-center rounded-full bg-[#E8EAEE] p-[3.5px]">
                <button
                  type="button"
                  onClick={() => setMode("book")}
                  className={`h-full rounded-full px-[18px] text-[12.5px] font-semibold transition-colors duration-200 ${
                    mode === "book" ? "bg-[#0F172A] text-white" : "text-[#64748B]"
                  }`}
                >
                  Book a doctor
                </button>
                <button
                  type="button"
                  onClick={() => setMode("upcoming")}
                  className={`h-full rounded-full px-[18px] text-[12.5px] font-semibold transition-colors duration-200 ${
                    mode === "upcoming"
                      ? "bg-[#0F172A] text-white"
                      : "text-[#64748B]"
                  }`}
                >
                  Upcoming
                </button>
              </div>
            </div>

            {mode === "book" ? (
              <>
                {/* Clean Specialist Card — No Awkward Overhanging Heart */}
                <div className="mt-[18px] flex items-center justify-between rounded-[24px] border border-white bg-white p-[15px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
                  <div className="flex items-center gap-[12px]">
                    <div className="h-[56px] w-[56px] shrink-0 overflow-hidden rounded-[18px] bg-[#E8ECEF]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/showcase/doctor-female.webp"
                        alt="Dr. Meera Nair"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                        Dr. Meera Nair
                      </p>
                      <p className="mt-[2px] text-[12px] text-[#64748B]">
                        Cardiologist · 12 yrs exp
                      </p>
                      <p className="mt-[4px] flex items-center gap-[4px] text-[11.5px] text-[#64748B]">
                        <Star className="h-[11px] w-[11px] fill-[#F59E0B] text-[#F59E0B]" />
                        <span className="font-semibold text-[#0F172A]">5.0</span>
                        <span>(184 reviews)</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[16px] bg-[#FFF1F2] p-[5px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/showcase/heart-red-3d.webp"
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                {/* Slot Selector Card */}
                <div className="mt-[14px] flex flex-1 flex-col justify-between rounded-[24px] border border-white bg-white p-[17px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                        Appointment slot
                      </p>
                      <span className="text-[12px] font-medium text-[#64748B]">
                        October
                      </span>
                    </div>

                    <div className="mt-[14px] grid grid-cols-5 gap-[7px]">
                      {DAYS.map((x) => {
                        const active = day === x.n;
                        return (
                          <button
                            key={x.n}
                            type="button"
                            onClick={() => {
                              setDay(x.n);
                              setBooked(false);
                            }}
                            className={`flex h-[70px] flex-col items-center justify-center gap-[3px] rounded-[18px] transition-colors duration-200 ${
                              active
                                ? "bg-[#174EC9] text-white"
                                : "bg-[#F4F5F7] text-[#0F172A] hover:bg-[#EBEEF2]"
                            }`}
                          >
                            <span
                              className={`text-[11px] font-medium ${
                                active ? "text-white/80" : "text-[#64748B]"
                              }`}
                            >
                              {x.d}
                            </span>
                            <span
                              className="text-[17px] font-semibold"
                              style={{ fontVariantNumeric: "tabular-nums" }}
                            >
                              {x.n}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-[16px] text-[12px] font-medium text-[#64748B]">
                      Available times
                    </p>
                    <div className="mt-[9px] grid grid-cols-5 gap-[6px]">
                      {TIMES.map((t) => {
                        const active = time === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setTime(t);
                              setBooked(false);
                            }}
                            className={`h-[36px] rounded-full text-[11.5px] font-semibold transition-colors duration-200 ${
                              active
                                ? "bg-[#0F172A] text-white"
                                : "bg-[#F4F5F7] text-[#334155] hover:bg-[#EBEEF2]"
                            }`}
                            style={{ fontVariantNumeric: "tabular-nums" }}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-[18px] flex items-center justify-between rounded-[16px] bg-[#F4F5F7] px-[14px] py-[11px] text-[12px]">
                      <div>
                        <p className="font-semibold text-[#0F172A]">
                          Video consultation
                        </p>
                        <p className="text-[#64748B]">30 min · Instant summary</p>
                      </div>
                      <span
                        className="text-[14px] font-semibold text-[#0F172A]"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        ₹800
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBooked(true)}
                    className="mt-[14px] flex h-[54px] w-full items-center justify-center gap-[7px] rounded-full bg-[#174EC9] text-[15px] font-semibold text-white transition-transform active:scale-[0.98]"
                  >
                    {booked ? (
                      <>
                        <Check className="h-[17px] w-[17px]" strokeWidth={2.4} />
                        Booked · Oct {day} at {time}
                      </>
                    ) : (
                      "Book Appointment"
                    )}
                  </button>
                </div>
              </>
            ) : (
              <div className="mt-[18px] space-y-[12px]">
                <div className="rounded-[24px] border border-white bg-white p-[16px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#ECFDF5] px-[10px] py-[4px] text-[11px] font-semibold text-[#047857]">
                      Confirmed
                    </span>
                    <span className="flex items-center gap-[4px] text-[12px] text-[#64748B]">
                      <Clock className="h-[12px] w-[12px]" /> Oct 14 · 10:30 AM
                    </span>
                  </div>
                  <div className="mt-[14px] flex items-center gap-[12px]">
                    <div className="h-[54px] w-[54px] shrink-0 overflow-hidden rounded-[18px] bg-[#E8ECEF]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/showcase/doctor-male.webp"
                        alt="Dr. Kabir Rao"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold text-[#0F172A]">
                        Dr. Kabir Rao
                      </p>
                      <p className="text-[12px] text-[#64748B]">
                        Pulmonologist · Video consult
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMode("book")}
                    className="mt-[16px] h-[44px] w-full rounded-full bg-[#F4F5F7] text-[13px] font-semibold text-[#0F172A]"
                  >
                    Reschedule
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared Floating Bottom Dock on Overview & Appointments */}
      {activeScreen !== 1 && (
        <div
          className="absolute bottom-[26px] left-1/2 z-20 flex h-[58px] -translate-x-1/2 items-center gap-[12px] rounded-full border border-black/[0.04] bg-white px-[14px]"
          style={{ boxShadow: "0 12px 28px rgba(15,23,42,0.08)" }}
        >
          <button
            type="button"
            aria-label="Appointments"
            onClick={() => onScreenChange?.(2)}
            className={`flex h-[40px] w-[42px] items-center justify-center rounded-[14px] transition-colors duration-200 ${
              activeScreen === 2 ? "bg-[#0F172A] text-white" : "text-[#64748B]"
            }`}
          >
            <Calendar className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Health Overview"
            onClick={() => onScreenChange?.(0)}
            className={`flex h-[40px] w-[42px] items-center justify-center rounded-[14px] transition-colors duration-200 ${
              activeScreen === 0 ? "bg-[#0F172A] text-white" : "text-[#64748B]"
            }`}
          >
            <Home className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Onboarding"
            onClick={() => onScreenChange?.(1)}
            className="flex h-[40px] w-[42px] items-center justify-center rounded-[14px] text-[#64748B] hover:text-[#0F172A]"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
        </div>
      )}
    </div>
  );
}
