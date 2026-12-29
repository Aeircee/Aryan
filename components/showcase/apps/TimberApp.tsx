"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Compass,
  Heart,
  Home,
  Minus,
  Plus,
  RotateCw,
  Search,
  ShoppingBag,
  Star,
  User,
} from "lucide-react";

interface AppScreenProps {
  activeScreen?: number;
  onScreenChange?: (idx: number) => void;
}

interface FurnitureItem {
  id: string;
  name: string;
  category: "Chairs" | "Lounge" | "Lamps";
  material: string;
  price: number;
  rating: string;
  reviews: number;
  img: string;
  imgBg: string;
  swatch: string;
}

const ITEMS: FurnitureItem[] = [
  {
    id: "sage",
    name: "Verona Club",
    category: "Chairs",
    material: "Sage velvet · Natural oak",
    price: 28900,
    rating: "4.8",
    reviews: 94,
    img: "/showcase/chair-sage.webp",
    imgBg: "#F0F1EC",
    swatch: "#6F8366",
  },
  {
    id: "sienna",
    name: "Sienna Lounge",
    category: "Lounge",
    material: "Terracotta velvet · Walnut",
    price: 24500,
    rating: "4.9",
    reviews: 128,
    img: "/showcase/chair-terracotta.webp",
    imgBg: "#EBEBEA",
    swatch: "#AE5F32",
  },
  {
    id: "boucle",
    name: "Nordic Bouclé",
    category: "Chairs",
    material: "Ivory bouclé · Smoked ash",
    price: 31200,
    rating: "4.9",
    reviews: 76,
    img: "/showcase/chair-boucle.webp",
    imgBg: "#CBC9C1",
    swatch: "#DDD7C9",
  },
  {
    id: "lamp",
    name: "Olive Pleat Lamp",
    category: "Lamps",
    material: "Ceramic glaze · Linen shade",
    price: 8400,
    rating: "4.7",
    reviews: 62,
    img: "/showcase/furniture-lamp.webp",
    imgBg: "#C0BAAD",
    swatch: "#6B7448",
  },
];

const CATS = ["All", "Chairs", "Lounge", "Lamps"] as const;

export default function TimberApp({
  activeScreen = 1,
  onScreenChange,
}: AppScreenProps) {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [selectedId, setSelectedId] = useState<string>("sage");
  const [favs, setFavs] = useState<Record<string, boolean>>({ sage: true });
  const [qty, setQty] = useState(1);
  const [bagCount, setBagCount] = useState(1);
  const [added, setAdded] = useState(false);
  const [angle, setAngle] = useState(0);

  const selectedItem = ITEMS.find((i) => i.id === selectedId) ?? ITEMS[0];
  const filteredItems =
    cat === "All" ? ITEMS : ITEMS.filter((i) => i.category === cat);

  const toggleFav = (id: string) => {
    setFavs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        backgroundColor: activeScreen === 1 ? "#141F19" : "#F2F2EF",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {/* Screen 0: Light Spacious Furniture Catalog — 100% Real Images & React UI */}
        {activeScreen === 0 && (
          <motion.div
            key="timber-catalog"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-[#F2F2EF] px-[20px] pb-[94px] pt-[60px] text-[#0E1808]"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#5F6658]">
                  Timber &amp; Co
                </p>
                <p className="text-[24px] font-semibold leading-tight tracking-[-0.03em]">
                  Living Edit
                </p>
              </div>

              <div className="flex items-center gap-[8px]">
                <button
                  type="button"
                  aria-label="Search furniture"
                  className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-black/[0.06] bg-white text-[#0E1808]"
                >
                  <Search className="h-[17px] w-[17px]" strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  aria-label={`Cart (${bagCount})`}
                  onClick={() => onScreenChange?.(2)}
                  className="relative flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#0E1808] text-white"
                >
                  <ShoppingBag className="h-[16px] w-[16px]" strokeWidth={1.8} />
                  <span
                    className="absolute -right-[2px] -top-[2px] flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#896F35] px-[3px] text-[9.5px] font-bold text-white"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {bagCount}
                  </span>
                </button>
              </div>
            </div>

            {/* Category Chips */}
            <div className="showcase-no-scrollbar mt-[16px] flex items-center gap-[8px] overflow-x-auto">
              {CATS.map((c) => {
                const active = cat === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    className={`h-[36px] shrink-0 whitespace-nowrap rounded-full px-[15px] text-[12.5px] font-medium transition-colors duration-200 ${
                      active
                        ? "bg-[#315317] text-white"
                        : "border border-black/[0.06] bg-white text-[#3F4838] hover:bg-[#EAECE6]"
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            {/* Compact Dark Exclusive Teaser Strip */}
            <button
              type="button"
              onClick={() => onScreenChange?.(1)}
              className="mt-[14px] flex h-[62px] w-full items-center justify-between overflow-hidden rounded-[20px] bg-[#121C16] pl-[16px] pr-[10px] text-left text-white transition-transform active:scale-[0.99]"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#BAC0B5]">
                  Atelier Drop
                </p>
                <p className="text-[13.5px] font-semibold">
                  Emerald Velvet Armchair
                </p>
              </div>
              <div className="flex items-center gap-[8px]">
                <div className="h-[46px] w-[46px] overflow-hidden rounded-[12px] bg-[#121C16]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/showcase/chair-forest.webp"
                    alt=""
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <ArrowRight className="h-[15px] w-[15px] text-[#BAC0B5]" />
              </div>
            </button>

            {/* 2×2 Product Card Grid — Explicit Aspect Ratios, Zero Black Rectangles */}
            <div className="mt-[14px] grid flex-1 grid-cols-2 gap-[11px]">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedId(item.id);
                    setQty(1);
                    setAdded(false);
                    setAngle(0);
                    onScreenChange?.(2);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setSelectedId(item.id);
                      onScreenChange?.(2);
                    }
                  }}
                  className="flex cursor-pointer flex-col overflow-hidden rounded-[22px] border border-black/[0.04] bg-white p-[7px] shadow-[0_6px_18px_rgba(14,24,8,0.04)] transition-transform duration-200 active:scale-[0.98]"
                >
                  <div
                    className="relative h-[142px] w-full overflow-hidden rounded-[16px]"
                    style={{ backgroundColor: item.imgBg }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.img}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                    <button
                      type="button"
                      aria-label={`Favorite ${item.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFav(item.id);
                      }}
                      className="absolute right-[7px] top-[7px] flex h-[28px] w-[28px] items-center justify-center rounded-full bg-white/90 text-[#0E1808]"
                    >
                      <Heart
                        className={`h-[13px] w-[13px] ${
                          favs[item.id] ? "fill-[#315317] text-[#315317]" : ""
                        }`}
                        strokeWidth={1.9}
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-[5px] pb-[4px] pt-[9px]">
                    <div>
                      <p className="truncate text-[13px] font-semibold leading-tight text-[#0E1808]">
                        {item.name}
                      </p>
                      <p className="mt-[2px] flex items-center gap-[3px] text-[10.5px] text-[#6A7162]">
                        <Star className="h-[10px] w-[10px] fill-[#896F35] text-[#896F35]" />
                        <span className="font-semibold text-[#0E1808]">
                          {item.rating}
                        </span>
                        <span>({item.reviews})</span>
                      </p>
                    </div>
                    <p
                      className="mt-[6px] text-[13.5px] font-semibold text-[#0E1808]"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Navigation */}
            <div
              className="absolute bottom-[26px] left-1/2 z-20 flex h-[56px] -translate-x-1/2 items-center gap-[10px] rounded-full border border-black/[0.05] bg-white px-[12px]"
              style={{ boxShadow: "0 12px 26px rgba(14,24,8,0.08)" }}
            >
              <button
                type="button"
                aria-label="Catalog"
                onClick={() => onScreenChange?.(0)}
                className="flex h-[38px] items-center gap-[6px] rounded-full bg-[#0E1808] px-[14px] text-[12px] font-semibold text-white"
              >
                <Home className="h-[14px] w-[14px]" strokeWidth={2} />
                Shop
              </button>
              <button
                type="button"
                aria-label="Exclusive"
                onClick={() => onScreenChange?.(1)}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-[#6A7162] hover:text-[#0E1808]"
              >
                <Compass className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                aria-label="Detail"
                onClick={() => onScreenChange?.(2)}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-[#6A7162] hover:text-[#0E1808]"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                aria-label="Profile"
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-[#6A7162] hover:text-[#0E1808]"
              >
                <User className="h-[18px] w-[18px]" strokeWidth={1.8} />
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 1: Dark Forest Exclusive Hero Spotlight (Default Landing Screen) */}
        {activeScreen === 1 && (
          <motion.div
            key="timber-exclusive"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col justify-between bg-[#141F19] px-[22px] pb-[34px] pt-[60px] text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label="Browse catalog"
                onClick={() => onScreenChange?.(0)}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] text-white transition-transform active:scale-95"
              >
                <ChevronLeft className="h-[19px] w-[19px]" strokeWidth={1.8} />
              </button>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#BAC0B5]">
                Exclusive Edit
              </span>
              <button
                type="button"
                aria-label="Save armchair"
                onClick={() => toggleFav("exclusive")}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] text-white transition-transform active:scale-95"
              >
                <Heart
                  className={`h-[17px] w-[17px] ${
                    favs.exclusive ? "fill-white" : ""
                  }`}
                  strokeWidth={1.8}
                />
              </button>
            </div>

            {/* Editorial Title */}
            <div className="mt-[18px] text-center">
              <p className="text-[36px] font-medium leading-[1.04] tracking-[-0.035em] text-[#F5F6F5]">
                Emerald Velvet
              </p>
              <p className="mt-[8px] text-[13.5px] text-[#BAC0B5]">
                Channel-tufted lounge chair · Solid walnut legs
              </p>
            </div>

            {/* Seamless Studio Forest Green Chair — Exact Matched #141F19 Surface */}
            <div className="relative my-[6px] flex flex-1 items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/showcase/chair-forest.webp"
                alt="Deep forest green channel-tufted velvet lounge armchair"
                className="h-[346px] w-[346px] object-contain"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 46% 46% at 50% 52%, black 66%, transparent 98%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 46% 46% at 50% 52%, black 66%, transparent 98%)",
                }}
              />
            </div>

            {/* Footer Price & CTA */}
            <div className="space-y-[14px]">
              <div className="flex items-center justify-between px-[4px]">
                <div>
                  <p className="text-[11.5px] uppercase tracking-[0.08em] text-[#BAC0B5]">
                    Atelier Price
                  </p>
                  <p
                    className="mt-[2px] text-[26px] font-semibold leading-none tracking-[-0.025em] text-white"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    ₹34,900
                  </p>
                </div>
                <span className="inline-flex items-center gap-[4px] rounded-full border border-white/[0.12] bg-white/[0.06] px-[12px] py-[6px] text-[12px] font-medium text-[#F5F6F5]">
                  <Star className="h-[11.5px] w-[11.5px] fill-[#D4B46A] text-[#D4B46A]" />
                  4.9 · Limited
                </span>
              </div>

              <button
                type="button"
                onClick={() => onScreenChange?.(0)}
                className="flex h-[58px] w-full items-center justify-between rounded-full bg-[#F5F6F5] pl-[24px] pr-[7px] text-[15.5px] font-semibold text-[#0E1808] transition-transform active:scale-[0.98]"
              >
                <span>Shop Collection</span>
                <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#141F19] text-white">
                  <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </span>
              </button>
            </div>
          </motion.div>
        )}

        {/* Screen 2: Product Detail with Swatches & 360° Toggle */}
        {activeScreen === 2 && (
          <motion.div
            key="timber-detail"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col bg-[#F2F2EF] text-[#0E1808]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-[20px] pt-[60px]">
              <button
                type="button"
                aria-label="Back to catalog"
                onClick={() => onScreenChange?.(0)}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-black/[0.06] bg-white text-[#0E1808]"
              >
                <ChevronLeft className="h-[19px] w-[19px]" strokeWidth={1.8} />
              </button>
              <span className="rounded-full bg-white px-[12px] py-[5px] text-[11.5px] font-semibold text-[#3F4838] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                360° Studio View
              </span>
              <button
                type="button"
                aria-label="Favorite item"
                onClick={() => toggleFav(selectedItem.id)}
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-black/[0.06] bg-white text-[#0E1808]"
              >
                <Heart
                  className={`h-[17px] w-[17px] ${
                    favs[selectedItem.id]
                      ? "fill-[#315317] text-[#315317]"
                      : ""
                  }`}
                  strokeWidth={1.8}
                />
              </button>
            </div>

            {/* Studio Stage */}
            <div
              className="mx-[20px] mt-[16px] flex h-[310px] flex-col items-center justify-center overflow-hidden rounded-[28px] p-[12px] transition-colors duration-300"
              style={{ backgroundColor: selectedItem.imgBg }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedItem.img}
                alt={selectedItem.name}
                className="h-[256px] w-[256px] object-contain transition-transform duration-300"
                style={{
                  transform: angle % 2 === 1 ? "scaleX(-1)" : "scaleX(1)",
                  maskImage:
                    "radial-gradient(ellipse 48% 48% at 50% 50%, black 70%, transparent 99%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 48% 48% at 50% 50%, black 70%, transparent 99%)",
                }}
              />
              <button
                type="button"
                onClick={() => setAngle((a) => (a + 1) % 4)}
                className="mt-[6px] inline-flex items-center gap-[5px] rounded-full bg-white/90 px-[12px] py-[5px] text-[11px] font-semibold text-[#0E1808] shadow-sm active:scale-95"
              >
                <RotateCw className="h-[12px] w-[12px]" strokeWidth={2} />
                Rotate · {angle * 90}°
              </button>
            </div>

            {/* Product Details Sheet */}
            <div className="mt-auto flex flex-col gap-[14px] rounded-t-[30px] bg-white px-[22px] pb-[32px] pt-[20px] shadow-[0_-10px_28px_rgba(14,24,8,0.05)]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[22px] font-semibold leading-tight tracking-[-0.025em]">
                    {selectedItem.name}
                  </p>
                  <p className="mt-[3px] text-[12.5px] text-[#6A7162]">
                    {selectedItem.material}
                  </p>
                </div>
                <span className="inline-flex items-center gap-[4px] rounded-full bg-[#F2F2EF] px-[10px] py-[5px] text-[12px] font-semibold">
                  <Star className="h-[11px] w-[11px] fill-[#896F35] text-[#896F35]" />
                  {selectedItem.rating}
                </span>
              </div>

              {/* Finish Swatches */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[9px]">
                  {ITEMS.map((item) => {
                    const active = selectedId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Select ${item.name}`}
                        onClick={() => {
                          setSelectedId(item.id);
                          setAdded(false);
                        }}
                        className={`h-[26px] w-[26px] rounded-full border-2 transition-transform ${
                          active
                            ? "scale-110 border-[#0E1808] ring-2 ring-[#0E1808]/15"
                            : "border-white shadow-sm"
                        }`}
                        style={{ backgroundColor: item.swatch }}
                      />
                    );
                  })}
                </div>

                {/* Quantity Stepper */}
                <div className="flex items-center gap-[10px] rounded-full border border-[#E6E7E2] bg-[#F8F8F6] p-[3.5px]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white text-[#0E1808] shadow-sm active:scale-95"
                  >
                    <Minus className="h-[13px] w-[13px]" />
                  </button>
                  <span
                    className="w-[18px] text-center text-[15px] font-semibold"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(5, q + 1))}
                    className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white text-[#0E1808] shadow-sm active:scale-95"
                  >
                    <Plus className="h-[13px] w-[13px]" />
                  </button>
                </div>
              </div>

              {/* Price + Add to Cart */}
              <div className="mt-[4px] flex items-center gap-[12px]">
                <div className="min-w-[104px]">
                  <p className="text-[11px] text-[#6A7162]">Price</p>
                  <p
                    className="text-[22px] font-semibold leading-none tracking-[-0.025em]"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    ₹{(selectedItem.price * qty).toLocaleString("en-IN")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBagCount((c) => c + qty);
                    setAdded(true);
                  }}
                  className="flex h-[54px] flex-1 items-center justify-center gap-[7px] rounded-full bg-[#315317] text-[15px] font-semibold text-white transition-transform active:scale-[0.98]"
                >
                  {added ? (
                    <>
                      <Check className="h-[17px] w-[17px]" strokeWidth={2.3} />
                      Added to Bag
                    </>
                  ) : (
                    "Add to Bag"
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
