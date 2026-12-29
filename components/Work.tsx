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
  maxWidth,
}: {
  app: ShowcaseAppMeta;
  heightStyle: string;
  maxWidth?: string;
}) {
  const unitRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(unitRef, { amount: 0.35 });
  const reducedMotion = Boolean(useReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [screenIdx, setScreenIdx] = useState(INITIAL_SCREENS[app.id] ?? 0);

  // Auto-advance through multiple screens without requiring taps
  // Using setTimeout keyed on screenIdx resets the timer cleanly if user taps a dot or tab
  useEffect(() => {
    if (app.screenCount <= 1 || !isInView || hovered || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setScreenIdx((prev) => (prev + 1) % app.screenCount);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [app.screenCount, hovered, isInView, reducedMotion, screenIdx]);

  const statusBarTone = app.screenTones?.[screenIdx] ?? app.statusBarTone;
  const screenBg = app.screenBgs?.[screenIdx] ?? app.screenBg;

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
        style={{
          height: heightStyle,
          width: `calc(${heightStyle} * 418 / 872)`,
          ...(maxWidth ? { maxWidth } : {}),
        }}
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
  return (
    <div className="relative w-full bg-black py-10 md:hidden">
      <div
        className="showcase-no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
        aria-label="Mobile application showcase"
      >
        {SHOWCASE_APPS.map((app) => (
          <div
            key={app.id}
            className="relative flex w-full shrink-0 snap-center items-center justify-center px-6 py-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(300px 300px at 50% 49%, ${app.ambientGlow} 0%, rgba(255,255,255,0.025) 38%, transparent 72%)`,
              }}
            />

            <div className="relative z-10">
              <PhoneUnit
                app={app}
                heightStyle="min(70svh, 610px)"
                maxWidth="82vw"
              />
            </div>
          </div>
        ))}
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
      className="relative hidden w-full bg-black md:block"
      style={{ height: `${100 + LAST_INDEX * 94}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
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
      className="relative w-full bg-black"
    >
      <DesktopShowcase />
      <MobileShowcase />
    </section>
  );
}
