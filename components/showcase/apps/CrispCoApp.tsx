"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronsRight,
  Cookie,
  Heart,
  Menu,
  Minus,
  Plus,
  ShoppingBasket,
  Sparkles,
} from "lucide-react";

interface AppScreenProps {
  activeScreen?: number;
  onScreenChange?: (idx: number) => void;
}

interface SnackProduct {
  id: string;
  name: string;
  line1: string;
  line2: string;
  category: "Choco" | "Coconut" | "Baked";
  badge: string;
  pureLabel: string;
  pureValue: string;
  price: number;
  weight: string;
  cardBg: string;
  img: string;
  subtitle: string;
}

const PRODUCTS: SnackProduct[] = [
  {
    id: "cacao",
    name: "Dark Cacao",
    line1: "Dark",
    line2: "Cacao",
    category: "Choco",
    badge: "Chocolates",
    pureLabel: "Single Origin",
    pureValue: "72%",
    price: 299,
    weight: "140 g pouch",
    cardBg: "#EBDDDD",
    img: "/showcase/snack-cacao.webp",
    subtitle: "Roasted almond crunch",
  },
  {
    id: "coconut",
    name: "Coconut Chips",
    line1: "Coconut",
    line2: "Chips",
    category: "Coconut",
    badge: "Pure Baked",
    pureLabel: "Pure Coconut",
    pureValue: "100%",
    price: 249,
    weight: "120 g pouch",
    cardBg: "#F0ECCA",
    img: "/showcase/snack-coconut.webp",
    subtitle: "Slow toasted flakes",
  },
];

const CATS = ["All", "Choco", "Coconut", "Baked"] as const;

export default function CrispCoApp({
  activeScreen = 0,
  onScreenChange,
}: AppScreenProps) {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [selectedId, setSelectedId] = useState<string>("coconut");
  const [cart, setCart] = useState<Record<string, number>>({
    cacao: 1,
    coconut: 2,
  });
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const [paid, setPaid] = useState(false);

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedId) ?? PRODUCTS[1];

  const orderedProducts =
    cat === "Coconut"
      ? [PRODUCTS[1], PRODUCTS[0]]
      : [PRODUCTS[0], PRODUCTS[1]];

  const totalItems = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const subtotal = PRODUCTS.reduce(
    (sum, p) => sum + (cart[p.id] ?? 0) * p.price,
    0
  );
  const delivery = subtotal > 0 ? 40 : 0;
  const grandTotal = subtotal + delivery;

  const updateQty = (id: string, delta: number) => {
    setPaid(false);
    setCart((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(9, (prev[id] ?? 0) + delta)),
    }));
  };

  const detailQty = cart[selectedProduct.id] ?? 1;

  return (
    <div className="relative h-full w-full overflow-hidden bg-white text-[#0A0A0A]">
      <AnimatePresence mode="wait" initial={false}>
        {/* Screen 0: Browse */}
        {activeScreen === 0 && (
          <motion.div
            key="snack-home"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-white"
          >
            {/* Header */}
            <div className="flex items-start justify-between px-[22px] pt-[62px]">
              <div className="leading-[1.12] tracking-[-0.03em]">
                <p className="text-[26px] font-normal text-[#2A2A2D]">
                  Order From The
                </p>
                <p className="text-[28px] font-medium text-[#0A0A0A]">
                  Best Of <span className="font-bold">Snacks</span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Menu"
                className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-[#E8E8EC] bg-white transition-transform active:scale-95"
              >
                <Menu className="h-[19px] w-[19px]" strokeWidth={1.7} />
              </button>
            </div>

            {/* Full Readable Category Pill Strip — Zero Clipped Labels */}
            <div className="showcase-no-scrollbar mt-[22px] flex items-center gap-[8px] overflow-x-auto px-[22px]">
              {CATS.map((c) => {
                const active = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    className={`flex h-[40px] shrink-0 items-center gap-[6px] whitespace-nowrap rounded-full px-[16px] text-[13px] font-medium transition-colors duration-200 ${
                      active
                        ? "bg-[#111110] text-white"
                        : "bg-[#F3F3F5] text-[#3A3A3E] hover:bg-[#EAEAEF]"
                    }`}
                  >
                    {active && (
                      <span className="h-[6px] w-[6px] rounded-full bg-[#FADE4A]" />
                    )}
                    {c}
                  </button>
                );
              })}
            </div>

            {/* Section Title */}
            <div className="mt-[24px] flex items-center justify-between px-[22px]">
              <p className="text-[19px] tracking-[-0.02em]">
                <span className="font-normal text-[#3A3A3E]">
                  {cat === "All" ? "Featured " : `${cat} `}
                </span>
                <span className="font-bold text-[#0A0A0A]">Collection</span>
              </p>
              <button
                type="button"
                aria-label="View snack details"
                onClick={() => {
                  setSelectedId(orderedProducts[0].id);
                  onScreenChange?.(1);
                }}
                className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#F5F5F7] text-[#111110] transition-transform active:scale-95"
              >
                <ArrowRight className="h-[16px] w-[16px]" strokeWidth={1.8} />
              </button>
            </div>

            {/* Horizontal Product Cards with Matched Pastel Backgrounds & Full Image Clearance */}
            <div className="showcase-no-scrollbar mt-[16px] flex gap-[14px] overflow-x-auto px-[22px] pb-[10px]">
              {orderedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setSelectedId(p.id);
                    onScreenChange?.(1);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setSelectedId(p.id);
                      onScreenChange?.(1);
                    }
                  }}
                  className="relative flex h-[358px] w-[262px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[30px] p-[18px] text-left transition-transform duration-200 active:scale-[0.99]"
                  style={{ backgroundColor: p.cardBg }}
                >
                  {/* Top Text Zone — completely clear of pouch image */}
                  <div className="relative z-10 flex items-start justify-between">
                    <div>
                      <p className="text-[24px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#111110]">
                        {p.line1} {p.line2}
                      </p>
                      <span className="mt-[8px] inline-block rounded-full bg-white/90 px-[11px] py-[4px] text-[11px] font-medium text-[#3A3535]">
                        {p.badge}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`Favorite ${p.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setFavs((prev) => ({ ...prev, [p.id]: !prev[p.id] }));
                      }}
                      className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-white/85 text-[#111110]"
                    >
                      <Heart
                        className={`h-[15px] w-[15px] ${
                          favs[p.id] ? "fill-[#111110]" : ""
                        }`}
                        strokeWidth={1.8}
                      />
                    </button>
                  </div>

                  {/* Dedicated Centered Pouch Stage (blends seamlessly with cardBg) */}
                  <div className="relative my-[6px] flex flex-1 items-center justify-center overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.img}
                      alt={p.name}
                      className="showcase-float-slow h-[206px] w-[206px] object-contain"
                      style={{
                        maskImage:
                          "radial-gradient(ellipse 46% 46% at 50% 50%, black 66%, transparent 98%)",
                        WebkitMaskImage:
                          "radial-gradient(ellipse 46% 46% at 50% 50%, black 66%, transparent 98%)",
                      }}
                    />
                  </div>

                  {/* Bottom Price Pill */}
                  <div
                    className="relative z-10 flex h-[54px] items-center justify-between rounded-full bg-white/92 pl-[18px] pr-[5px]"
                    style={{ boxShadow: "0 8px 20px rgba(0,0,0,0.06)" }}
                  >
                    <div>
                      <span
                        className="text-[17px] font-semibold text-[#111110]"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        ₹{p.price}
                      </span>
                      <span className="ml-[5px] text-[11px] text-[#7A7A80]">
                        / {p.weight.split(" ")[0]}g
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`Add ${p.name} to cart`}
                      onClick={(e) => {
                        e.stopPropagation();
                        updateQty(p.id, 1);
                      }}
                      className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#111110] text-white transition-transform active:scale-90"
                    >
                      <ShoppingBasket className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Black Cart Bar */}
            <button
              type="button"
              onClick={() => onScreenChange?.(2)}
              className="mt-auto flex h-[106px] w-full items-center justify-between rounded-t-[34px] bg-[#111110] px-[24px] pb-[14px] text-white transition-colors hover:bg-[#191918]"
            >
              <div className="flex items-center gap-[14px]">
                <span
                  className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#FADE4A] text-[16px] font-bold text-[#111110]"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {totalItems}
                </span>
                <div className="text-left">
                  <p className="text-[17px] font-semibold">Cart</p>
                  <p
                    className="text-[12.5px] text-white/60"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {totalItems} {totalItems === 1 ? "item" : "items"} · ₹
                    {subtotal.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
              <div className="flex -space-x-[12px]">
                {PRODUCTS.map((p) => (
                  <div
                    key={p.id}
                    className="flex h-[44px] w-[44px] items-center justify-center overflow-hidden rounded-full border-2 border-[#111110] p-[3px]"
                    style={{ backgroundColor: p.cardBg }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.img}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </button>
          </motion.div>
        )}

        {/* Screen 1: Product Detail */}
        {activeScreen === 1 && (
          <motion.div
            key="snack-detail"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-[#FAFAFA] px-[22px] pb-[32px] pt-[62px]"
          >
            {/* Header — Back left, Favorite right */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label="Back to browse"
                onClick={() => onScreenChange?.(0)}
                className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#E6E6EB] bg-white text-[#111110] transition-transform active:scale-95"
              >
                <ChevronLeft className="h-[20px] w-[20px]" strokeWidth={1.8} />
              </button>
              <span className="flex items-center gap-[5px] rounded-full bg-white px-[12px] py-[6px] text-[12px] font-medium text-[#525256] shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                <Cookie className="h-[13px] w-[13px]" strokeWidth={1.8} />
                {selectedProduct.badge}
              </span>
              <button
                type="button"
                aria-label="Favorite"
                onClick={() =>
                  setFavs((prev) => ({
                    ...prev,
                    [selectedProduct.id]: !prev[selectedProduct.id],
                  }))
                }
                className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#E6E6EB] bg-white text-[#111110] transition-transform active:scale-95"
              >
                <Heart
                  className={`h-[18px] w-[18px] ${
                    favs[selectedProduct.id] ? "fill-[#111110]" : ""
                  }`}
                  strokeWidth={1.8}
                />
              </button>
            </div>

            {/* Title Block */}
            <div className="mt-[18px] text-center">
              <p className="text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A]">
                {selectedProduct.name}
              </p>
              <p className="mt-[5px] text-[13.5px] text-[#7A7A80]">
                {selectedProduct.subtitle} · {selectedProduct.weight}
              </p>
            </div>

            {/* Seamless Pastel Halo Stage + Pouch */}
            <div
              className="relative mt-[18px] flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[32px] p-[18px]"
              style={{ backgroundColor: selectedProduct.cardBg }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedProduct.img}
                alt={selectedProduct.name}
                className="showcase-float-slow h-[276px] w-[276px] object-contain"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 46% 46% at 50% 50%, black 66%, transparent 98%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 46% 46% at 50% 50%, black 66%, transparent 98%)",
                }}
              />

              {/* Clean Metric Pill */}
              <div className="mt-[4px] flex h-[56px] w-[214px] items-center justify-between rounded-full bg-white/90 px-[20px] shadow-[0_8px_22px_rgba(0,0,0,0.06)]">
                <span className="flex items-center gap-[5px] text-[12px] font-medium text-[#4A4A4F]">
                  <Sparkles className="h-[13px] w-[13px] text-[#7B7A22]" />
                  {selectedProduct.pureLabel}
                </span>
                <span
                  className="text-[22px] font-semibold tracking-[-0.03em] text-[#111110]"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {selectedProduct.pureValue}
                </span>
              </div>
            </div>

            {/* Standard Left-to-Right Quantity Stepper + Price + Add To Cart */}
            <div className="mt-[18px] flex flex-col gap-[14px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[12px]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => updateQty(selectedProduct.id, -1)}
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#E2E2E7] bg-white text-[#111110] transition-transform active:scale-95"
                  >
                    <Minus className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </button>
                  <span
                    className="w-[34px] text-center text-[24px] font-semibold tracking-[-0.02em]"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {String(Math.max(1, detailQty)).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => updateQty(selectedProduct.id, 1)}
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#E2E2E7] bg-white text-[#111110] transition-transform active:scale-95"
                  >
                    <Plus className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </button>
                </div>

                <div
                  className="flex h-[44px] items-center justify-center rounded-full bg-[#FADE4A] px-[20px] text-[19px] font-semibold text-[#111110]"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  ₹{selectedProduct.price * Math.max(1, detailQty)}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if ((cart[selectedProduct.id] ?? 0) === 0) {
                    updateQty(selectedProduct.id, 1);
                  }
                  onScreenChange?.(2);
                }}
                className="flex h-[62px] w-full items-center justify-between rounded-full bg-[#111110] pl-[26px] pr-[7px] text-[16.5px] font-semibold text-white transition-transform active:scale-[0.98]"
              >
                <span>Add To Cart</span>
                <span className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#FADE4A] text-[#111110]">
                  <ShoppingBasket className="h-[19px] w-[19px]" strokeWidth={1.9} />
                </span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 2: Cart */}
        {activeScreen === 2 && (
          <motion.div
            key="snack-cart"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-[22px] pb-[22px] pt-[62px]">
              <div className="flex items-center gap-[12px]">
                <button
                  type="button"
                  aria-label="Back to snacks"
                  onClick={() => onScreenChange?.(0)}
                  className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#E6E6EB] bg-white text-[#111110]"
                >
                  <ChevronLeft className="h-[19px] w-[19px]" strokeWidth={1.8} />
                </button>
                <p className="text-[28px] font-semibold tracking-[-0.03em]">
                  Cart
                </p>
              </div>
              <span
                className="flex h-[38px] min-w-[38px] items-center justify-center rounded-full bg-[#FADE4A] px-[10px] text-[14px] font-bold text-[#111110]"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {totalItems}
              </span>
            </div>

            {/* Dark Cart Sheet */}
            <div className="flex flex-1 flex-col justify-between rounded-t-[36px] bg-[#111110] px-[22px] pb-[32px] pt-[16px] text-white">
              <div>
                <div className="mx-auto mb-[22px] h-[4px] w-[44px] rounded-full bg-white/18" />

                <div className="space-y-[18px]">
                  {PRODUCTS.map((item) => {
                    const q = cart[item.id] ?? 0;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-[22px] border border-white/[0.08] bg-white/[0.04] p-[12px]"
                      >
                        <div className="flex items-center gap-[12px]">
                          <div
                            className="flex h-[56px] w-[56px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] p-[4px]"
                            style={{ backgroundColor: item.cardBg }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.img}
                              alt={item.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="text-[15px] font-semibold leading-tight text-white">
                              {item.name}
                            </p>
                            <p
                              className="mt-[3px] text-[12px] text-white/55"
                              style={{ fontVariantNumeric: "tabular-nums" }}
                            >
                              ₹{item.price} × {q}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-[8px]">
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name}`}
                            onClick={() => updateQty(item.id, -1)}
                            className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white/12 text-white active:scale-95"
                          >
                            <Minus className="h-[13px] w-[13px]" />
                          </button>
                          <span
                            className="w-[16px] text-center text-[13.5px] font-semibold"
                            style={{ fontVariantNumeric: "tabular-nums" }}
                          >
                            {q}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${item.name}`}
                            onClick={() => updateQty(item.id, 1)}
                            className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#FADE4A] text-[#111110] active:scale-95"
                          >
                            <Plus className="h-[13px] w-[13px]" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-[14px]">
                {/* Summary Ticket Card — Clean Separation From Pouches */}
                <div className="rounded-[26px] bg-[#FADE4A] px-[20px] py-[18px] text-[#111110]">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#3C3718]">Subtotal</span>
                    <span
                      className="font-semibold"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="mt-[6px] flex items-center justify-between text-[13px]">
                    <span className="text-[#3C3718]">Delivery</span>
                    <span
                      className="font-semibold"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      ₹{delivery}
                    </span>
                  </div>
                  <div className="my-[12px] h-[1px] bg-[#111110]/12" />
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[11.5px] font-medium text-[#4D471F]">
                        Total Amount
                      </p>
                      <p
                        className="mt-[2px] text-[26px] font-bold leading-none tracking-[-0.03em]"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        INR {grandTotal.toLocaleString("en-IN")}.00
                      </p>
                    </div>
                    <span className="rounded-full bg-[#111110]/10 px-[10px] py-[4px] text-[11px] font-semibold">
                      Free bag
                    </span>
                  </div>
                </div>

                {/* Pay CTA */}
                <button
                  type="button"
                  onClick={() => setPaid((v) => !v)}
                  className="flex h-[62px] w-full items-center justify-between rounded-full bg-white pl-[26px] pr-[7px] text-[16.5px] font-semibold text-[#111110] transition-transform active:scale-[0.98]"
                >
                  <span>{paid ? "Order Confirmed" : "Make Payment"}</span>
                  <span className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#FADE4A]">
                    {paid ? (
                      <Check className="h-[20px] w-[20px]" strokeWidth={2.4} />
                    ) : (
                      <ChevronsRight
                        className="showcase-chevron-nudge h-[20px] w-[20px]"
                        strokeWidth={2}
                      />
                    )}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
