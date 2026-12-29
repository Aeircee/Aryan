"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, ShoppingBag, Star } from "lucide-react";

const PRODUCTS = [
  {
    tab: "Capsules",
    name: "Oceanix 60",
    subtitle: "Daily Marine Complex",
    dose: "250 mg · 60 vegan caps",
    rating: "4.9",
    price: 1890,
    img: "/showcase/verda-trio.webp",
    seamless: true,
    alt: "Three translucent minimalist glass supplement capsule bottles",
  },
  {
    tab: "Tablets",
    name: "Botanica D3",
    subtitle: "Immunity & Bone Support",
    dose: "2000 IU · 90 tablets",
    rating: "4.8",
    price: 1290,
    img: "/showcase/verda-amber.webp",
    seamless: false,
    alt: "Amber glass supplement bottle with matte olive cap",
  },
  {
    tab: "Powders",
    name: "Greens Blend",
    subtitle: "Adaptogen & Mineral Mix",
    dose: "300 g · 30 servings",
    rating: "4.7",
    price: 2190,
    img: "/showcase/verda-jar.webp",
    seamless: false,
    alt: "Frosted sage glass wellness supplement jar",
  },
] as const;

const TABS = ["All", "Capsules", "Tablets", "Powders"] as const;

export default function VerdaApp() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Capsules");
  const [qty, setQty] = useState(1);
  const [bagCount, setBagCount] = useState(2);
  const [added, setAdded] = useState(false);

  const product =
    PRODUCTS.find((p) => p.tab === tab) ?? PRODUCTS[0];

  const handleBuy = () => {
    setBagCount((c) => c + qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-white text-[#101A05]">
      {/* Minimal Header */}
      <div className="flex items-center justify-between px-[22px] pt-[62px]">
        <button
          type="button"
          aria-label="Menu"
          className="flex h-[36px] w-[36px] flex-col items-start justify-center gap-[5px]"
        >
          <span className="h-[1.6px] w-[20px] rounded-full bg-[#101A05]" />
          <span className="h-[1.6px] w-[13px] rounded-full bg-[#101A05]" />
        </button>

        <span className="text-[17px] font-semibold tracking-[-0.015em]">
          Verda
        </span>

        <button
          type="button"
          aria-label={`Shopping bag with ${bagCount} items`}
          className="relative flex h-[36px] w-[36px] items-center justify-end text-[#101A05]"
        >
          <ShoppingBag className="h-[20px] w-[20px]" strokeWidth={1.7} />
          <span
            className="absolute bottom-[2px] left-[2px] flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#364506] px-[4px] text-[9.5px] font-bold text-white"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {bagCount}
          </span>
        </button>
      </div>

      {/* Display Title */}
      <div className="px-[22px] pt-[20px]">
        <p className="text-[42px] font-normal leading-[1.0] tracking-[-0.04em] text-[#101A05]">
          Supplements
        </p>
      </div>

      {/* Clean Category Underline Tabs */}
      <div className="showcase-no-scrollbar mt-[18px] flex items-center gap-[20px] overflow-x-auto border-b border-[#EFEFEF] px-[22px]">
        {TABS.map((t) => {
          const isActive = tab === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTab(t);
                setQty(1);
                setAdded(false);
              }}
              className={`relative shrink-0 pb-[11px] text-[13.5px] transition-colors duration-200 ${
                isActive
                  ? "font-semibold text-[#101A05]"
                  : "font-normal text-[#7B7870] hover:text-[#101A05]"
              }`}
            >
              {t}
              {isActive && (
                <motion.span
                  layoutId="verda-tab-line"
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#364506]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Crisp Unlabeled High-Res Product Photography Stage */}
      <div className="relative mx-[22px] mt-[16px] flex h-[288px] items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={product.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`flex h-full w-full items-center justify-center overflow-hidden ${
              product.seamless ? "bg-white" : "rounded-[24px] bg-[#F2F0EC]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.img}
              alt={product.alt}
              className={`h-full w-full ${
                product.seamless
                  ? "object-contain p-[6px]"
                  : "object-cover object-center"
              }`}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Centered Product Hierarchy */}
      <div className="mt-[12px] px-[24px] text-center">
        <div className="inline-flex items-center gap-[5px] rounded-full bg-[#F4F3EE] px-[10px] py-[3.5px] text-[11px] font-medium text-[#364506]">
          <Star className="h-[10.5px] w-[10.5px] fill-[#5F570C] text-[#5F570C]" />
          <span style={{ fontVariantNumeric: "tabular-nums" }}>
            {product.rating} · Lab Tested
          </span>
        </div>
        <p className="mt-[9px] text-[25px] font-semibold leading-tight tracking-[-0.025em] text-[#101A05]">
          {product.name}
        </p>
        <p className="mt-[3px] text-[13.5px] text-[#56544D]">
          {product.subtitle}
        </p>
        <p className="mt-[2px] text-[12px] text-[#8E8A80]">
          {product.dose}
        </p>
      </div>

      {/* Balanced Price + Qty Stepper + Buy Now */}
      <div className="mt-auto px-[22px] pb-[32px] pt-[16px]">
        <div className="mb-[14px] flex items-center justify-between">
          <div>
            <p className="text-[11px] text-[#8E8A80]">Total</p>
            <p
              className="text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#101A05]"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              ₹{(product.price * qty).toLocaleString("en-IN")}
            </p>
          </div>

          <div className="flex items-center gap-[10px] rounded-full border border-[#E5E3DD] bg-[#FAF9F7] p-[4px]">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-[#101A05] shadow-[0_1px_4px_rgba(0,0,0,0.06)] active:scale-95"
            >
              <Minus className="h-[14px] w-[14px]" strokeWidth={1.8} />
            </button>
            <span
              className="w-[20px] text-center text-[16px] font-semibold text-[#101A05]"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {qty}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQty((q) => Math.min(9, q + 1))}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-[#101A05] shadow-[0_1px_4px_rgba(0,0,0,0.06)] active:scale-95"
            >
              <Plus className="h-[14px] w-[14px]" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBuy}
          className="flex h-[56px] w-full items-center justify-center gap-[8px] rounded-full bg-[#101A05] text-[15.5px] font-semibold text-white transition-transform active:scale-[0.98]"
        >
          {added ? (
            <>
              <Check className="h-[17px] w-[17px]" strokeWidth={2.4} />
              Added to Bag
            </>
          ) : (
            "Buy Now"
          )}
        </button>
      </div>
    </div>
  );
}
