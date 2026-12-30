"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { PAPER } from "@/lib/research";

type IntroToken =
  | { kind: "word"; text: string }
  | {
      kind: "img";
      src: string;
      alt: string;
      className: string;
      rotate?: number;
    };

// Carefully paced so NO two icons/logos ever appear adjacent (minimum 4 words between every visual)
const INTRO_TOKENS: IntroToken[] = [
  ..."HELLO, I'M ARYAN CHAUDHARY".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/aryan-portrait.webp",
    alt: "Aryan Chaudhary wearing black cap",
    className:
      "h-[2em] w-[2em] rounded-full object-cover object-top ring-1 ring-white/25",
    rotate: -4,
  },
  ..."CO-FOUNDER & CTO OF".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/meilysian-logo.webp",
    alt: "Meilysian logo",
    className:
      "h-[1.35em] w-auto rounded-[0.26em] object-contain shadow-[0_6px_18px_rgba(0,224,78,0.22)]",
    rotate: -2,
  },
  ..."AND I AM HONESTLY OBSESSED WITH PRODUCTS.".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/sticker-cap.webp",
    alt: "Minimal black cap sticker",
    className: "h-[1.6em] w-auto object-contain",
    rotate: -8,
  },
  ..."DESIGN ISN'T JUST WHAT I DO,".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/sticker-book.webp",
    alt: "Dieter Rams design book cover",
    className:
      "h-[1.82em] w-auto rounded-[0.14em] object-contain shadow-[0_10px_24px_rgba(0,0,0,0.6)]",
    rotate: -14,
  },
  ..."IT'S LITERALLY HOW I SEE THE WORLD".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/sticker-globe.webp",
    alt: "Pixel Earth globe icon",
    className: "h-[1.52em] w-auto object-contain",
    rotate: -3,
  },
  ..."I FIND INSPIRATION WHILE TRAVELING,".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/sticker-headphones.webp",
    alt: "Silver over-ear headphones sticker",
    className: "h-[1.82em] w-auto object-contain",
    rotate: 8,
  },
  ..."IN A GREAT APP,".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/goodlife-icon.webp",
    alt: "GoodLife app icon",
    className:
      "h-[1.62em] w-[1.62em] rounded-[0.38em] object-cover shadow-[0_6px_18px_rgba(255,0,60,0.3)]",
    rotate: -5,
  },
  ..."OR A RANDOM SKETCH".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/sticker-bee.webp",
    alt: "Playful firefly doodle sticker",
    className: "h-[1.72em] w-auto object-contain",
    rotate: 6,
  },
  ..."ON A BLANK PAGE. I LOVE CRAFTING EXPERIENCES, TELLING STORIES"
    .split(" ")
    .map((text) => ({
      kind: "word" as const,
      text,
    })),
  {
    kind: "img",
    src: "/intro/sticker-coffee.webp",
    alt: "Iced coffee sticker",
    className: "h-[1.86em] w-auto object-contain",
    rotate: -7,
  },
  ..."THROUGH INTERFACES, AND BUILDING".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
  {
    kind: "img",
    src: "/intro/dc-mark.webp",
    alt: "Doctor Codiey monogram",
    className:
      "h-[1.52em] w-auto rounded-[0.38em] border border-white/15 bg-[#111113] p-[0.26em] object-contain",
    rotate: -4,
  },
  ..."IDEAS WITH DOCTOR CODIEY THAT TRULY CONNECT WITH PEOPLE"
    .split(" ")
    .map((text) => ({
      kind: "word" as const,
      text,
    })),
  {
    kind: "img",
    src: "/intro/sticker-bike.webp",
    alt: "Yellow bicycle sign icon",
    className: "h-[1.72em] w-auto object-contain",
    rotate: 0,
  },
  ..."FOR ME, DESIGN IS A WAY OF LIFE.".split(" ").map((text) => ({
    kind: "word" as const,
    text,
  })),
];

function RevealToken({
  token,
  index,
  total,
  progress,
}: {
  token: IntroToken;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const step = 1 / total;
  const start = index * step;
  const end = Math.min(1, start + step * 1.4);

  const opacity = useTransform(progress, [start, end], [0.24, 1]);
  const y = useTransform(progress, [start, end], [6, 0]);
  const scale = useTransform(
    progress,
    [start, end],
    token.kind === "word" ? [1, 1] : [0.86, 1]
  );

  if (token.kind === "word") {
    return (
      <motion.span
        style={{ opacity, y }}
        className="inline-block align-middle text-white"
      >
        {token.text}
      </motion.span>
    );
  }

  return (
    <motion.span
      style={{ opacity, y, scale, rotate: token.rotate ?? 0 }}
      className="inline-flex shrink-0 items-center justify-center align-middle mx-[0.2em] my-[-0.22em]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={token.src}
        alt={token.alt}
        loading="eager"
        className={`select-none ${token.className}`}
      />
    </motion.span>
  );
}

export default function Intro() {
  const ref = useRef<HTMLElement | null>(null);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const w = window as Window & {
      webkitAudioContext?: typeof AudioContext;
    };
    const AudioCtx = window.AudioContext || w.webkitAudioContext;
    if (AudioCtx) {
      audioRef.current = new AudioCtx();
    }
    return () => {
      void audioRef.current?.close().catch(() => {});
      audioRef.current = null;
    };
  }, []);

  const playTick = () => {
    const ctx = audioRef.current;
    if (!ctx) return;

    if (ctx.state === "suspended") void ctx.resume().catch(() => {});

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "square";
    osc.frequency.value = 850;

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  };

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "center 38%"],
  });

  const step = 1 / INTRO_TOKENS.length;
  const lastIndex = useRef(-1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const index = Math.floor(v / step);

    if (index !== lastIndex.current && index >= 0 && index < INTRO_TOKENS.length) {
      playTick();
      lastIndex.current = index;
    }
  });

  const dotLeft = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.02, 1]);
  const actionsOpacity = useTransform(scrollYProgress, [0.72, 1], [0.55, 1]);
  const actionsY = useTransform(scrollYProgress, [0.72, 1], [10, 0]);

  return (
    <section
      ref={ref}
      aria-label="About Aryan Chaudhary"
      className="relative z-10 flex min-h-[96svh] w-full items-center justify-center bg-transparent px-5 py-20 sm:px-8 md:min-h-[116vh] md:px-14 md:py-28 lg:px-20"
    >
      <div className="relative z-10 flex w-full max-w-[1160px] flex-col gap-10 md:gap-12">
        <p className="flex flex-wrap items-center justify-center gap-x-[0.3em] gap-y-[0.34em] text-center font-sans text-[1.1rem] font-medium uppercase leading-[1.85] tracking-[0.015em] text-white sm:text-[1.4rem] sm:leading-[1.95] md:justify-start md:gap-x-[0.32em] md:gap-y-[0.44em] md:text-left md:text-[1.8rem] md:leading-[2.05] lg:text-[2.1rem] lg:leading-[2.15]">
          {INTRO_TOKENS.map((token, i) => (
            <RevealToken
              key={`${token.kind}-${i}`}
              token={token}
              index={i}
              total={INTRO_TOKENS.length}
              progress={scrollYProgress}
            />
          ))}
        </p>

        {/* Minimal scroll-progress rail */}
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full rounded-full bg-white/15"
        >
          <motion.span
            className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-white"
            style={{ scaleX: lineScale }}
          />
          <motion.span
            className="absolute top-1/2 h-[12px] w-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.45)]"
            style={{ left: dotLeft }}
          />
        </div>

        {/* Preserved action links */}
        <motion.div
          style={{ opacity: actionsOpacity, y: actionsY }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:justify-start"
        >
          <Link
            href="/bear"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black transition-transform duration-200 hover:scale-[1.02] hover:bg-white/90 sm:text-sm"
          >
            <span>Bear — Polar Archive</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href={PAPER.route}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.1] sm:text-sm"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Research Paper</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
