"use client";

import React, { useLayoutEffect, useRef } from "react";
import { iosDisplay, iosRounded, iosText } from "./fonts";

interface IPhoneFrameProps {
  children: React.ReactNode;
  statusBarTone?: "light" | "dark";
  screenBg?: string;
  appLabel: string;
  className?: string;
  style?: React.CSSProperties;
}

/*
 * Exact concentric Black Titanium iPhone 16 Pro proportions:
 * Outer chassis: 418 × 872 (ratio 0.4793, matching physical 71.5 × 149.6 mm)
 *   - Metallic rail: 4px (0.957% of width)  → outer radius 68px (16.268% / 7.798%)
 *   - Glass bezel:  10px (2.439% of 410w)  → bezel radius 64px (15.610% / 7.407%)
 *   - Active screen: 390 × 844             → screen radius 54px (13.846% / 6.398%)
 * 68 - 4 = 64; 64 - 10 = 54 — exact mathematical concentricity at every size.
 */
export default function IPhoneFrame({
  children,
  statusBarTone = "light",
  screenBg = "#000000",
  appLabel,
  className = "",
  style,
}: IPhoneFrameProps) {
  const screenSlotRef = useRef<HTMLDivElement | null>(null);
  const scaledRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const slot = screenSlotRef.current;
    const inner = scaledRef.current;
    if (!slot || !inner) return;

    const applyScale = () => {
      // clientWidth returns un-transformed layout width, immune to parent 3D rotateY/scale
      const w = slot.clientWidth;
      if (w <= 0) return;
      inner.style.transform = `scale(${w / 390})`;
    };

    applyScale();
    const ro = new ResizeObserver(applyScale);
    ro.observe(slot);
    return () => ro.disconnect();
  }, []);

  const ink = statusBarTone === "light" ? "#FFFFFF" : "#0A0A0C";

  return (
    <div
      className={`relative select-none ${iosDisplay.variable} ${iosText.variable} ${iosRounded.variable} ${className}`}
      style={{
        aspectRatio: "418 / 872",
        ...style,
      }}
      role="img"
      aria-label={`${appLabel} mobile application screen`}
    >
      {/* Left hardware buttons: Action + Volume Up + Volume Down */}
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[14.2%] h-[3.2%] w-[3px] rounded-l-[2px]"
        style={{
          background:
            "linear-gradient(180deg, #323236 0%, #101012 50%, #2c2c30 100%)",
          boxShadow: "-1px 0 0 rgba(255,255,255,0.08)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[20.6%] h-[6.7%] w-[3px] rounded-l-[2px]"
        style={{
          background:
            "linear-gradient(180deg, #323236 0%, #101012 50%, #2c2c30 100%)",
          boxShadow: "-1px 0 0 rgba(255,255,255,0.08)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[28.8%] h-[6.7%] w-[3px] rounded-l-[2px]"
        style={{
          background:
            "linear-gradient(180deg, #323236 0%, #101012 50%, #2c2c30 100%)",
          boxShadow: "-1px 0 0 rgba(255,255,255,0.08)",
        }}
      />
      {/* Right hardware button: Side/Power */}
      <span
        aria-hidden="true"
        className="absolute -right-[2.5px] top-[23.6%] h-[9.6%] w-[3px] rounded-r-[2px]"
        style={{
          background:
            "linear-gradient(180deg, #323236 0%, #101012 50%, #2c2c30 100%)",
          boxShadow: "1px 0 0 rgba(255,255,255,0.08)",
        }}
      />

      {/* Uniform Black Titanium Outer Chassis */}
      <div
        className="relative h-full w-full"
        style={{
          padding: "0.957%",
          borderRadius: "16.268% / 7.798%",
          background:
            "linear-gradient(145deg, #3a3a3f 0%, #18181b 20%, #09090b 52%, #232327 80%, #3b3b40 100%)",
          boxShadow:
            "0 44px 96px -24px rgba(0,0,0,0.92), 0 18px 42px -12px rgba(0,0,0,0.78), 0 0 0 0.5px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.22)",
        }}
      >
        {/* Inner Specular Edge Chamfer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[1px]"
          style={{
            borderRadius: "16.05% / 7.68%",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />

        {/* Sleek Pure Black Front Glass Bezel */}
        <div
          className="relative h-full w-full bg-[#020203]"
          style={{
            padding: "2.439%",
            borderRadius: "15.610% / 7.407%",
            boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.05)",
          }}
        >
          {/* Active Display Viewport — fixed 390×844 logical iOS screen scaled identically on all devices */}
          <div
            ref={screenSlotRef}
            className="relative h-full min-h-0 w-full min-w-0 overflow-hidden"
            style={{
              borderRadius: "13.846% / 6.398%",
              backgroundColor: screenBg,
              fontFamily:
                "var(--font-ios-display), var(--font-sans), 'SF Pro Display', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
            }}
          >
            <div
              ref={scaledRef}
              className="absolute left-0 top-0 origin-top-left"
              style={{
                width: 390,
                height: 844,
                transform: "scale(0.78)",
                willChange: "transform",
              }}
            >
              {/* Status Bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-0 z-40 flex h-[54px] items-center justify-between px-[32px] pt-[6px]"
                style={{ color: ink }}
              >
                <span
                  className="text-[15.5px] font-semibold tracking-[-0.02em]"
                  style={{
                    fontFamily: "var(--font-ios-display), var(--font-ios-text), sans-serif",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  9:41
                </span>

                <div className="flex items-center gap-[6px]">
                  <svg width="17" height="11" viewBox="0 0 17 11" fill="none">
                    <rect x="0.5" y="7" width="2.7" height="4" rx="1" fill="currentColor" />
                    <rect x="4.6" y="5" width="2.7" height="6" rx="1" fill="currentColor" />
                    <rect x="8.7" y="2.8" width="2.7" height="8.2" rx="1" fill="currentColor" />
                    <rect x="12.8" y="0.5" width="2.7" height="10.5" rx="1" fill="currentColor" />
                  </svg>
                  <svg width="15" height="11" viewBox="0 0 16 12" fill="none">
                    <path
                      d="M8 9.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm-3.1-1.9a4.7 4.7 0 0 1 6.2 0l-1.1 1.2a3.1 3.1 0 0 0-4 0L4.9 7.3Zm-2.5-2.6a8.3 8.3 0 0 1 11.2 0l-1.1 1.2a6.7 6.7 0 0 0-9 0L2.4 4.7ZM0 2.1a11.9 11.9 0 0 1 16 0l-1.1 1.2a10.3 10.3 0 0 0-13.8 0L0 2.1Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div className="flex items-center gap-[1.5px]">
                    <div
                      className="flex h-[11.5px] w-[23px] items-center rounded-[3.2px] p-[1.5px]"
                      style={{
                        border: `1.2px solid ${
                          statusBarTone === "light"
                            ? "rgba(255,255,255,0.45)"
                            : "rgba(10,10,12,0.38)"
                        }`,
                      }}
                    >
                      <div className="h-full w-[82%] rounded-[1.8px] bg-current" />
                    </div>
                    <div
                      className="h-[4px] w-[1.5px] rounded-r-[1px]"
                      style={{
                        backgroundColor:
                          statusBarTone === "light"
                            ? "rgba(255,255,255,0.45)"
                            : "rgba(10,10,12,0.38)",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic Island */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[12px] z-50 flex h-[34px] w-[120px] -translate-x-1/2 items-center justify-end rounded-full bg-[#000000] pr-[11px]"
                style={{
                  boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.07)",
                }}
              >
                <span
                  className="relative h-[11px] w-[11px] rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 38% 36%, #2c4166 0%, #0d1629 45%, #040507 80%)",
                    boxShadow: "inset 0 0 2px rgba(120,165,255,0.35)",
                  }}
                >
                  <span className="absolute left-[2.5px] top-[2px] h-[2.5px] w-[2.5px] rounded-full bg-white/35" />
                </span>
              </div>

              {/* Application Interface Content */}
              <div className="relative h-full w-full">{children}</div>

              {/* Subtle Top Glass Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-40"
                style={{
                  background:
                    "linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 20%, rgba(255,255,255,0) 38%)",
                }}
              />

              {/* Home Indicator */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[9px] left-1/2 z-50 h-[5px] w-[134px] -translate-x-1/2 rounded-full"
                style={{
                  backgroundColor:
                    statusBarTone === "light"
                      ? "rgba(255,255,255,0.88)"
                      : "rgba(10,10,12,0.82)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
