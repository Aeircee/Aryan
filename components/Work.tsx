"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { SHOWCASE_APPS, type ShowcaseAppMeta } from "./showcase/apps-data";
import IPhoneFrame from "./showcase/IPhoneFrame";
import ScreenPager from "./showcase/ScreenPager";
import PulseApp from "./showcase/apps/PulseApp";
import CrispCoApp from "./showcase/apps/CrispCoApp";
import RoastwayApp from "./showcase/apps/RoastwayApp";
import KuberApp from "./showcase/apps/KuberApp";
import TimberApp from "./showcase/apps/TimberApp";
import VerdaApp from "./showcase/apps/VerdaApp";
import VitalsApp from "./showcase/apps/VitalsApp";

const TOTAL_SLIDES = SHOWCASE_APPS.length;
const LAST_INDEX = TOTAL_SLIDES - 1;
const PROGRESS_START = 0.03;
const PROGRESS_END = 0.97;

const MAGNET_K = 6.2;
const TANH_HALF_K = Math.tanh(MAGNET_K * 0.5);

function applyMagneticDetent(progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  const scaled = clamped * LAST_INDEX;
  const idx = Math.min(LAST_INDEX - 1, Math.floor(scaled));
  const t = scaled - idx;
  const magnetized =
    0.5 + (0.5 * Math.tanh((t - 0.5) * MAGNET_K)) / TANH_HALF_K;
  return (idx + magnetized) / LAST_INDEX;
}

// Default landing screen index for each app (showcases the strongest hero screen first)
const INITIAL_SCREENS: Record<string, number> = {
  ecg: 0, // Hero: ECG Results
  snacks: 0, // Hero: Browse Best Of Snacks
  coffee: 1, // Hero: Home Menu (iconic center shot)
  fintech: 1, // Hero: Balance & Transactions (center shot)
  furniture: 1, // Hero: Exclusive green velvet chair (center elevated shot)
  supplements: 0, // Single hero screen
  telemedicine: 0, // Hero: Health Overview with real 3D blue lungs + SpO2
};

function renderAppScreen(
  id: string,
  activeScreen: number,
  onScreenChange: (idx: number) => void
) {
  switch (id) {
    case "ecg":
      return <PulseApp activeScreen={activeScreen} onScreenChange={onScreenChange} />;
    case "snacks":
      return <CrispCoApp activeScreen={activeScreen} onScreenChange={onScreenChange} />;
    case "coffee":
      return <RoastwayApp activeScreen={activeScreen} onScreenChange={onScreenChange} />;
    case "fintech":
      return <KuberApp activeScreen={activeScreen} onScreenChange={onScreenChange} />;
    case "furniture":
      return <TimberApp activeScreen={activeScreen} onScreenChange={onScreenChange} />;
    case "supplements":
      return <VerdaApp />;
    case "telemedicine":
      return <VitalsApp activeScreen={activeScreen} onScreenChange={onScreenChange} />;
    default:
      return null;
  }
}

/* Stateful black iPhone slide — auto-cycles screens automatically when visible (pauses on hover / reduced motion) */
function PhoneUnit({
  app,
  heightStyle,
  widthStyle,
  isFocused = true,
}: {
  app: ShowcaseAppMeta;
  heightStyle?: string;
  widthStyle?: string;
  isFocused?: boolean;
}) {
  const unitRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(unitRef, { amount: 0.15 });
  const reducedMotion = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [screenIdx, setScreenIdx] = useState(INITIAL_SCREENS[app.id] ?? 0);

  // Auto-advance through multiple screens without requiring taps
  // Using setTimeout keyed on screenIdx resets the timer cleanly if user taps a dot or tab
  useEffect(() => {
    if (
      app.screenCount <= 1 ||
      !isInView ||
      !isFocused ||
      hovered ||
      reducedMotion
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      setScreenIdx((prev) => (prev + 1) % app.screenCount);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [app.screenCount, hovered, isFocused, isInView, reducedMotion, screenIdx]);

  const statusBarTone = app.screenTones?.[screenIdx] ?? app.statusBarTone;
  const screenBg = app.screenBgs?.[screenIdx] ?? app.screenBg;

  const frameStyle: React.CSSProperties = widthStyle
    ? { width: widthStyle }
    : {
        height: heightStyle,
        width: `calc(${heightStyle} * 418 / 872)`,
      };

  return (
    <div
      ref={unitRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col items-center"
    >
      <IPhoneFrame
        statusBarTone={statusBarTone}
        screenBg={screenBg}
        appLabel={app.title}
        style={frameStyle}
      >
        {renderAppScreen(app.id, screenIdx, setScreenIdx)}
      </IPhoneFrame>

      <ScreenPager
        count={app.screenCount}
        active={screenIdx}
        onChange={setScreenIdx}
        label={app.title}
      />
    </div>
  );
}

function DesktopSlide({
  app,
  index,
  magneticProgress,
  reducedMotion,
}: {
  app: ShowcaseAppMeta;
  index: number;
  magneticProgress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const center = index / LAST_INDEX;
  const step = 1 / LAST_INDEX;

  const phoneY = useTransform(
    magneticProgress,
    [center - step, center, center + step],
    reducedMotion ? [0, 0, 0] : [20, 0, -14]
  );
  const phoneScale = useTransform(
    magneticProgress,
    [center - step, center, center + step],
    reducedMotion ? [1, 1, 1] : [0.9, 1, 0.9]
  );
  const phoneRotateY = useTransform(
    magneticProgress,
    [center - step, center, center + step],
    reducedMotion ? [0, 0, 0] : [-9, 0, 9]
  );
  const phoneOpacity = useTransform(
    magneticProgress,
    [center - step * 0.95, center, center + step * 0.95],
    [0.44, 1, 0.44]
  );

  return (
    <div
      className="relative flex h-full shrink-0 items-center justify-center overflow-hidden"
      style={{ width: `${100 / TOTAL_SLIDES}%`, perspective: "1800px" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(520px 520px at 50% 49%, ${app.ambientGlow} 0%, rgba(255,255,255,0.03) 34%, transparent 68%)`,
        }}
      />

      <motion.div
        className="relative z-10"
        style={{
          y: phoneY,
          scale: phoneScale,
          rotateY: phoneRotateY,
          opacity: phoneOpacity,
          transformStyle: "preserve-3d",
          willChange: "transform, opacity",
        }}
      >
        <PhoneUnit app={app} heightStyle="clamp(490px, 76dvh, 728px)" />
      </motion.div>
    </div>
  );
}

function MobileShowcase() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());

  // Track which phone sits closest to the horizontal viewport center so each
  // card scales/fades cleanly while swiping on touch devices.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const box = scroller.getBoundingClientRect();
      const centerX = box.left + box.width / 2;

      let closest = 0;
      let minDist = Infinity;

      slideRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - centerX);
        if (dist < minDist) {
          minDist = dist;
          closest = idx;
        }
      });

      setActiveIdx(closest);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="relative w-full bg-transparent py-6 md:hidden">
      <div
        ref={scrollerRef}
        className="showcase-no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto px-[10vw] touch-pan-x"
        style={{ WebkitOverflowScrolling: "touch" }}
        aria-label="Mobile application showcase"
      >
        {SHOWCASE_APPS.map((app, index) => {
          const isActive = index === activeIdx;
          return (
            <div
              key={app.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              className="relative flex w-[80vw] shrink-0 snap-center items-center justify-center px-3 py-4"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(280px 280px at 50% 49%, ${app.ambientGlow} 0%, rgba(255,255,255,0.025) 38%, transparent 72%)`,
                  opacity: isActive ? 1 : 0.35,
                }}
              />

              <motion.div
                className="relative z-10 will-change-transform"
                animate={
                  reducedMotion
                    ? { scale: 1, opacity: 1 }
                    : {
                        scale: isActive ? 1 : 0.9,
                        opacity: isActive ? 1 : 0.45,
                        y: isActive ? 0 : 12,
                      }
                }
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <PhoneUnit
                  app={app}
                  isFocused={isActive}
                  widthStyle="min(72vw, calc(66svh * 418 / 872), 300px)"
                />
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DesktopShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const normalized = useTransform(
    scrollYProgress,
    [PROGRESS_START, PROGRESS_END],
    [0, 1]
  );

  const magneticTarget = useTransform(normalized, (v) =>
    reducedMotion ? Math.max(0, Math.min(1, v)) : applyMagneticDetent(v)
  );

  const magneticProgress = useSpring(magneticTarget, {
    stiffness: 150,
    damping: 26,
    mass: 0.32,
  });

  const activeProgress = reducedMotion ? magneticTarget : magneticProgress;

  const trackX = useTransform(
    activeProgress,
    [0, 1],
    ["0%", `-${(LAST_INDEX / TOTAL_SLIDES) * 100}%`]
  );

  useEffect(() => {
    if (reducedMotion) return;

    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    let isAutoSettling = false;

    const clearTimer = () => {
      if (settleTimer) {
        clearTimeout(settleTimer);
        settleTimer = null;
      }
      isAutoSettling = false;
    };

    const scheduleSettle = () => {
      if (isAutoSettling) return;
      if (settleTimer) clearTimeout(settleTimer);

      settleTimer = setTimeout(() => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;

        const scrolledInside = -rect.top;
        const rawProgress = scrolledInside / scrollable;
        if (rawProgress <= 0.015 || rawProgress >= 0.985) return;

        const norm = Math.max(
          0,
          Math.min(1, (rawProgress - PROGRESS_START) / (PROGRESS_END - PROGRESS_START))
        );
        const slidePos = norm * LAST_INDEX;
        const nearest = Math.round(slidePos);

        if (Math.abs(slidePos - nearest) > 0.035) {
          const targetNorm = nearest / LAST_INDEX;
          const targetProgress =
            PROGRESS_START + targetNorm * (PROGRESS_END - PROGRESS_START);
          const containerDocTop = window.scrollY + rect.top;
          const targetY = containerDocTop + targetProgress * scrollable;

          isAutoSettling = true;
          window.scrollTo({ top: targetY, behavior: "smooth" });
          setTimeout(() => {
            isAutoSettling = false;
          }, 520);
        }
      }, 220);
    };

    window.addEventListener("scroll", scheduleSettle, { passive: true });
    window.addEventListener("wheel", clearTimer, { passive: true });
    window.addEventListener("touchstart", clearTimer, { passive: true });
    window.addEventListener("keydown", clearTimer, { passive: true });

    return () => {
      clearTimer();
      window.removeEventListener("scroll", scheduleSettle);
      window.removeEventListener("wheel", clearTimer);
      window.removeEventListener("touchstart", clearTimer);
      window.removeEventListener("keydown", clearTimer);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative hidden w-full bg-transparent md:block"
      style={{ height: `${100 + LAST_INDEX * 94}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-transparent">
        <motion.div
          className="flex h-full will-change-transform"
          style={{
            width: `${TOTAL_SLIDES * 100}%`,
            x: trackX,
          }}
        >
          {SHOWCASE_APPS.map((app, index) => (
            <DesktopSlide
              key={app.id}
              app={app}
              index={index}
              magneticProgress={activeProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section
      id="work-showcase"
      aria-label="Selected iOS Application Designs"
      className="relative w-full bg-transparent"
    >
      <DesktopShowcase />
      <MobileShowcase />
    </section>
  );
}
