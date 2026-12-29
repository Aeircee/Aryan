"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Check,
  Coffee,
  Flame,
  Heart,
  Home,
  Search,
  ShoppingBag,
  Snowflake,
  Sparkles,
  Star,
  User,
} from "lucide-react";

interface AppScreenProps {
  activeScreen?: number;
  onScreenChange?: (idx: number) => void;
}

interface DrinkItem {
  id: "oat" | "citrus";
  name: string;
  tag: string;
  rating: string;
  reviews: number;
  basePrice: number;
  oldPrice: number;
  stageBg: string;
  cardBg: string;
  watermark: string;
  img: string;
  notes: string;
  desc: string;
}

const DRINKS: DrinkItem[] = [
  {
    id: "oat",
    name: "Oat Cappuccino",
    tag: "Barista's Choice",
    rating: "4.8",
    reviews: 230,
    basePrice: 285,
    oldPrice: 340,
    stageBg: "#DDE6D6",
    cardBg: "#DDE6D6",
    watermark: "OAT",
    img: "/showcase/coffee-oat.webp",
    notes: "Oat milk · Vanilla",
    desc: "Smooth double espresso layered with steamed oat milk and toasted micro-foam.",
  },
  {
    id: "citrus",
    name: "Citrus Tonic",
    tag: "Cold Brew Edit",
    rating: "4.6",
    reviews: 164,
    basePrice: 310,
    oldPrice: 360,
    stageBg: "#EFE0CC",
    cardBg: "#EFE0CC",
    watermark: "YUZU",
    img: "/showcase/coffee-citrus.webp",
    notes: "Blood orange · Tonic",
    desc: "Bright single-origin espresso poured over chilled botanical tonic and dried orange.",
  },
];

const SIZES = [
  { key: "Small", delta: 0 },
  { key: "Medium", delta: 45 },
  { key: "Large", delta: 90 },
];

const CATEGORIES = [
  { key: "All", label: "Hot", Icon: Flame, dot: "#F4C95A" },
  { key: "Iced", label: "Iced", Icon: Snowflake, dot: "#9DD17A" },
  { key: "Brew", label: "Brew", Icon: Coffee, dot: "#C5CCFA" },
  { key: "Seasonal", label: "Specials", Icon: Sparkles, dot: "#F2C6B8" },
] as const;

export default function RoastwayApp({
  activeScreen = 1,
  onScreenChange,
}: AppScreenProps) {
  const [size, setSize] = useState("Small");
  const [category, setCategory] = useState<string>("All");
  const [drinkId, setDrinkId] = useState<"oat" | "citrus">("oat");
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const [basketCount, setBasketCount] = useState(2);
  const [added, setAdded] = useState(false);

  const activeDrink = DRINKS.find((d) => d.id === drinkId) ?? DRINKS[0];
  const delta = SIZES.find((s) => s.key === size)?.delta ?? 0;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#141914] text-white">
      <AnimatePresence mode="wait" initial={false}>
        {/* Screen 0: Daily Pour Onboarding */}
        {activeScreen === 0 && (
          <motion.div
            key="coffee-onboarding"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col justify-between bg-[#141914] px-[18px] pb-[30px] pt-[58px]"
          >
            {/* Warm Golden Hero Poster Card */}
            <div className="relative flex flex-1 flex-col items-center overflow-hidden rounded-[32px] bg-[#F3C853] px-[20px] pt-[24px] text-[#141914]">
              <span className="rounded-full bg-[#141914] px-[14px] py-[6px] text-[11.5px] font-medium text-white">
                Roastway Reserve
              </span>
              <p className="mt-[18px] text-center text-[26px] font-medium tracking-[-0.03em] text-[#5C4918]">
                your Coffee
              </p>
              <p className="text-center text-[48px] font-black leading-[0.95] tracking-[-0.045em] text-[#161914]">
                your way
              </p>

              {/* Editorial Framed Drink Photograph */}
              <div className="relative mt-[14px] flex flex-1 w-full items-center justify-center">
                <div className="h-[268px] w-[216px] overflow-hidden rounded-[26px] bg-[#DDE6D6] shadow-[0_20px_42px_rgba(32,22,4,0.22)] ring-1 ring-black/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/showcase/coffee-oat.webp"
                    alt="Iced oat cappuccino"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Compact Frosted Product Strip */}
              <div
                className="mb-[16px] mt-[14px] flex h-[54px] w-full items-center justify-between rounded-[18px] bg-[#141914]/82 pl-[16px] pr-[7px] text-white"
                style={{ backdropFilter: "blur(12px)" }}
              >
                <div className="flex flex-col leading-tight">
                  <span className="text-[13px] font-semibold">Oat Cappuccino</span>
                  <span className="text-[10.5px] text-white/60">Single-origin blend</span>
                </div>
                <div className="flex items-center gap-[10px]">
                  <span
                    className="text-[15px] font-semibold"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    ₹285
                  </span>
                  <button
                    type="button"
                    aria-label="Inspect drink"
                    onClick={() => {
                      setDrinkId("oat");
                      onScreenChange?.(2);
                    }}
                    className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#F3C853] text-[18px] font-semibold text-[#141914] active:scale-95"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-[20px] flex flex-col items-center gap-[14px]">
              <button
                type="button"
                onClick={() => onScreenChange?.(1)}
                className="h-[58px] w-full rounded-full bg-white text-[16.5px] font-semibold text-[#141914] transition-transform active:scale-[0.98]"
              >
                Get Started
              </button>
              <p className="text-[12.5px] text-white/55">
                Have an account?{" "}
                <span className="font-semibold text-white">Sign in</span>
              </p>
            </div>
          </motion.div>
        )}

        {/* Screen 1: Home Menu */}
        {activeScreen === 1 && (
          <motion.div
            key="coffee-home"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-[#141914] px-[20px] pb-[98px] pt-[60px]"
          >
            {/* Greeting */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[11px]">
                <div className="h-[44px] w-[44px] shrink-0 overflow-hidden rounded-full border border-white/15">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/aryan-chaudhary.jpg"
                    alt="Aryan Chaudhary"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11.5px] text-white/55">Good Morning</p>
                  <p className="text-[17px] font-semibold tracking-[-0.02em]">
                    Aryan Chaudhary
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Notifications"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white"
              >
                <Bell className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </button>
            </div>

            {/* Search Row */}
            <div className="mt-[16px] flex items-center gap-[9px]">
              <div className="flex h-[44px] min-w-0 flex-1 items-center gap-[9px] rounded-full bg-[#20261F] px-[14px] text-white/50">
                <Search className="h-[16px] w-[16px] shrink-0" strokeWidth={1.8} />
                <span className="truncate text-[13px]">Search coffee, pastry...</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrinkId("citrus");
                  onScreenChange?.(2);
                }}
                className="flex h-[44px] shrink-0 items-center gap-[5px] rounded-full bg-[#9DD17A] px-[14px] text-[12.5px] font-semibold text-[#141914] transition-transform active:scale-95"
              >
                <Sparkles className="h-[13px] w-[13px]" strokeWidth={2} />
                <span>For You</span>
              </button>
            </div>

            {/* Editorial Promo Banner (Integrated Arch Cutout — No Boxy Thumbnail) */}
            <div className="mt-[18px]">
              <div className="relative flex min-h-[128px] items-center overflow-hidden rounded-[24px] bg-[#F4C95A] pl-[18px] pr-[12px] py-[16px] text-[#141914]">
                <div className="relative z-10 flex max-w-[196px] flex-col items-start">
                  <span className="rounded-full bg-[#141914]/10 px-[9px] py-[3px] text-[10px] font-semibold uppercase tracking-[0.06em] text-[#3A2E0B]">
                    Daily Offer
                  </span>
                  <p className="mt-[7px] text-[18px] font-bold leading-[1.16] tracking-[-0.02em]">
                    Share a cup, get 30% off
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDrinkId("citrus");
                      onScreenChange?.(2);
                    }}
                    className="mt-[11px] rounded-full bg-[#141914] px-[15px] py-[6.5px] text-[11.5px] font-semibold text-white transition-transform active:scale-95"
                  >
                    Order Now
                  </button>
                </div>

                <div className="ml-auto h-[106px] w-[90px] shrink-0 overflow-hidden rounded-t-[45px] rounded-b-[14px] bg-[#EFE0CC] ring-2 ring-white/45 shadow-[0_10px_20px_rgba(32,20,4,0.16)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/showcase/coffee-citrus.webp"
                    alt="Citrus espresso tonic"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Horizontally Scrollable Category Chips — Zero Right-Edge Clipping */}
            <div className="showcase-no-scrollbar -mx-[20px] mt-[16px] flex items-center gap-[8px] overflow-x-auto px-[20px]">
              {CATEGORIES.map(({ key, label, Icon, dot }) => {
                const active = category === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCategory(key)}
                    className={`flex h-[38px] shrink-0 items-center gap-[7px] rounded-full pl-[5px] pr-[13px] text-[12px] font-medium transition-colors duration-200 ${
                      active
                        ? "bg-white text-[#141914]"
                        : "bg-[#20261F] text-white/80 hover:bg-[#283027]"
                    }`}
                  >
                    <span
                      className="flex h-[28px] w-[28px] items-center justify-center rounded-full text-[#141914]"
                      style={{ backgroundColor: dot }}
                    >
                      <Icon className="h-[13.5px] w-[13.5px]" strokeWidth={1.9} />
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Recommended Grid — Matched Card Surfaces to Studio Drink Photos */}
            <div className="mt-[18px] flex items-center justify-between">
              <p className="text-[15.5px] font-semibold">Recommended for you</p>
              <span className="text-[12px] text-white/50">See all</span>
            </div>

            <div className="mt-[11px] grid flex-1 grid-cols-2 gap-[12px]">
              {DRINKS.map((drink) => (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => {
                    setDrinkId(drink.id);
                    setAdded(false);
                    onScreenChange?.(2);
                  }}
                  className="flex flex-col overflow-hidden rounded-[22px] text-left text-[#141914] transition-transform duration-200 active:scale-[0.98]"
                  style={{ backgroundColor: drink.cardBg }}
                >
                  {/* Full-bleed Seamless Studio Drink Header */}
                  <div className="relative h-[138px] w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={drink.img}
                      alt={drink.name}
                      className="h-full w-full object-cover object-center"
                    />
                    <span className="absolute left-[9px] top-[9px] inline-flex items-center gap-[3px] rounded-full bg-white/92 px-[7px] py-[2.5px] text-[10px] font-semibold text-[#141914]">
                      <Star className="h-[9.5px] w-[9.5px] fill-[#141914]" />
                      {drink.rating}
                    </span>
                  </div>

                  {/* Clean Metadata Footer */}
                  <div className="flex flex-1 flex-col justify-between p-[11px]">
                    <div>
                      <p className="truncate text-[13.5px] font-semibold leading-tight tracking-[-0.015em]">
                        {drink.name}
                      </p>
                      <p className="mt-[2px] truncate text-[10.5px] text-[#4C5249]">
                        {drink.notes}
                      </p>
                    </div>
                    <div className="mt-[8px] flex items-center justify-between">
                      <span
                        className="text-[15px] font-bold"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        ₹{drink.basePrice}
                      </span>
                      <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#141914] text-white">
                        <ShoppingBag className="h-[13px] w-[13px]" strokeWidth={1.9} />
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom Capsule Navigation — Clear Dedicated Safe Area */}
            <div className="absolute bottom-[26px] left-1/2 z-20 flex h-[58px] -translate-x-1/2 items-center gap-[6px] rounded-full border border-white/[0.08] bg-[#1F251E]/95 px-[7px] shadow-[0_14px_30px_rgba(0,0,0,0.44)]">
              <div className="flex h-[44px] items-center gap-[7px] rounded-full bg-[#E1F2BC] px-[15px] text-[12.5px] font-semibold text-[#141914]">
                <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#9DD17A]">
                  <Home className="h-[13px] w-[13px]" strokeWidth={2} />
                </span>
                Home
              </div>
              <button
                type="button"
                aria-label="Favorites"
                onClick={() => onScreenChange?.(0)}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full text-white/60 hover:text-white"
              >
                <Heart className="h-[17px] w-[17px]" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                aria-label="Basket"
                onClick={() => onScreenChange?.(2)}
                className="relative flex h-[42px] w-[42px] items-center justify-center rounded-full text-white/60 hover:text-white"
              >
                <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.7} />
                {basketCount > 0 && (
                  <span
                    className="absolute right-[6px] top-[6px] flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#F4C95A] px-[3px] text-[9px] font-bold text-[#141914]"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {basketCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                aria-label="Profile"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full text-white/60 hover:text-white"
              >
                <User className="h-[17px] w-[17px]" strokeWidth={1.7} />
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 2: Drink Detail */}
        {activeScreen === 2 && (
          <motion.div
            key="coffee-detail"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-[#141914]"
          >
            {/* Matched Studio Stage */}
            <div
              className="relative flex h-[386px] items-center justify-center overflow-hidden rounded-b-[34px]"
              style={{ backgroundColor: activeDrink.stageBg }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none text-[112px] font-black tracking-[-0.06em] text-[#141914]/[0.06]"
              >
                {activeDrink.watermark}
              </span>

              <button
                type="button"
                aria-label="Back to menu"
                onClick={() => onScreenChange?.(1)}
                className="absolute left-[20px] top-[60px] flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#141914] text-white transition-transform active:scale-95"
              >
                <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                aria-label="Favorite drink"
                onClick={() =>
                  setFavs((prev) => ({
                    ...prev,
                    [activeDrink.id]: !prev[activeDrink.id],
                  }))
                }
                className="absolute right-[20px] top-[60px] flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/90 text-[#141914] transition-transform active:scale-95"
              >
                <Heart
                  className={`h-[18px] w-[18px] ${
                    favs[activeDrink.id] ? "fill-[#141914]" : ""
                  }`}
                  strokeWidth={1.8}
                />
              </button>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeDrink.img}
                alt={activeDrink.name}
                className="showcase-float-slow absolute bottom-[12px] left-1/2 h-[296px] w-[240px] -translate-x-1/2 object-contain"
              />
            </div>

            {/* Detail Copy & Size Selector */}
            <div className="flex flex-1 flex-col justify-between px-[22px] pb-[32px] pt-[18px]">
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#212720] px-[10px] py-[4px] text-[10.5px] font-medium text-[#9DD17A]">
                      {activeDrink.tag}
                    </span>
                    <p className="mt-[8px] text-[26px] font-bold tracking-[-0.03em]">
                      {activeDrink.name}
                    </p>
                  </div>
                  <div
                    className="pt-[12px] text-right"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    <p className="text-[22px] font-bold">
                      ₹{activeDrink.basePrice + delta}
                    </p>
                    <p className="text-[12px] text-white/40 line-through">
                      ₹{activeDrink.oldPrice + delta}
                    </p>
                  </div>
                </div>

                {/* Metadata Bento */}
                <div className="mt-[15px] grid grid-cols-2 gap-[10px]">
                  <div className="rounded-[18px] bg-[#1F251E] p-[13px]">
                    <p className="text-[18px] font-bold">{activeDrink.rating}/5</p>
                    <div className="mt-[2px] flex gap-[2px] text-[#9DD17A]">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`h-[11px] w-[11px] ${i <= 4 ? "fill-[#9DD17A]" : ""}`}
                        />
                      ))}
                    </div>
                    <p className="mt-[4px] text-[11px] text-white/50">
                      {activeDrink.reviews} reviews
                    </p>
                  </div>
                  <div className="rounded-[18px] bg-[#1F251E] p-[13px]">
                    <p className="text-[16px] font-bold">Roast Note</p>
                    <p className="mt-[6px] text-[11.5px] leading-snug text-white/60">
                      {activeDrink.notes}
                    </p>
                  </div>
                </div>

                {/* Size Selector */}
                <div className="mt-[15px] grid grid-cols-3 gap-[9px]">
                  {SIZES.map((s) => {
                    const active = size === s.key;
                    return (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => {
                          setSize(s.key);
                          setAdded(false);
                        }}
                        className={`h-[44px] rounded-full text-[13.5px] font-semibold transition-colors duration-200 ${
                          active
                            ? "bg-[#9DD17A] text-[#141914]"
                            : "bg-[#1F251E] text-white/80 hover:bg-[#293028]"
                        }`}
                      >
                        {s.key}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-[14px] text-[13px] leading-[1.48] text-white/60">
                  {activeDrink.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setBasketCount((c) => c + 1);
                  setAdded(true);
                }}
                className="flex h-[58px] w-full items-center justify-center gap-[8px] rounded-full bg-white text-[16px] font-semibold text-[#141914] transition-transform active:scale-[0.98]"
              >
                {added ? (
                  <>
                    <Check className="h-[18px] w-[18px]" strokeWidth={2.4} />
                    Added to Basket · {basketCount}
                  </>
                ) : (
                  <span>
                    Add to Basket · ₹{activeDrink.basePrice + delta}
                  </span>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
