"use client";

import React from "react";

interface ScreenPagerProps {
  count: number;
  active: number;
  onChange: (index: number) => void;
  label: string;
}

/*
 * Minimal subtle dots directly underneath a phone ONLY when that app
 * includes multiple screen designs (count > 1).
 */
export default function ScreenPager({
  count,
  active,
  onChange,
  label,
}: ScreenPagerProps) {
  if (count <= 1) return null;

  return (
    <div
      className="mt-3.5 flex items-center justify-center gap-2"
      role="tablist"
      aria-label={`${label} screens`}
    >
      {Array.from({ length: count }).map((_, idx) => {
        const isActive = idx === active;
        return (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`${label} screen ${idx + 1} of ${count}`}
            onClick={() => onChange(idx)}
            className="h-[6px] rounded-full transition-all duration-300 ease-out cursor-pointer"
            style={{
              width: isActive ? 18 : 6,
              backgroundColor: isActive
                ? "rgba(255, 255, 255, 0.92)"
                : "rgba(255, 255, 255, 0.28)",
            }}
          />
        );
      })}
    </div>
  );
}
