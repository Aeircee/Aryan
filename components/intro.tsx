"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent
} from "framer-motion";
import { PAPER } from "@/lib/research";

export default function Intro() {
  const ref = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const AudioCtx =
      window.AudioContext || (window as any).webkitAudioContext;
    audioRef.current = new AudioCtx();
  }, []);

  const playTick = () => {
    const ctx = audioRef.current;
    if (!ctx) return;

    if (ctx.state === "suspended") ctx.resume();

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

  // 🔥 KEY FIX → delayed start
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 35%", "center center"]
  });

  const text = `5+ years of designing and engineering high-performance, interactive web platforms. Powered by Next.js, TypeScript, and 3D web technologies, turning bold ideas into scalable, finely crafted products. Co-Founder and CTO of Meilysian, a dedicated app company whose first app is GoodLife.`;

  const words = text.split(" ");
  const step = 1 / words.length;

  const lastIndex = useRef(-1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const index = Math.floor(v / step);

    if (index !== lastIndex.current && index >= 0 && index < words.length) {
      playTick();
      lastIndex.current = index;
    }
  });

  const actionsOpacity = useTransform(scrollYProgress, [0.72, 1], [0.55, 1]);
  const actionsY = useTransform(scrollYProgress, [0.72, 1], [10, 0]);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[120vh] bg-[#050505] flex items-center justify-center px-6 md:px-20 py-24 overflow-hidden"
    >
      <div className="relative z-10 max-w-5xl flex flex-col items-center gap-8 sm:gap-10">
        <p
          className="
            text-center
            text-xl sm:text-2xl md:text-3xl lg:text-[2.8rem]
            leading-[1.35]
            flex flex-wrap justify-center
          "
        >
          {words.map((word, i) => {
            const start = i * step;
            const end = start + step;

            const opacity = useTransform(
              scrollYProgress,
              [start, end],
              [0.35, 1]
            );

            const y = useTransform(
              scrollYProgress,
              [start, end],
              [6, 0]
            );

            return (
              <motion.span
                key={i}
                style={{ opacity, y, color: "white" }}
                className="inline-block"
              >
                {word}&nbsp;
              </motion.span>
            );
          })}
        </p>

        <motion.div
          style={{ opacity: actionsOpacity, y: actionsY }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <Link
            href="/bear"
            className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-xs sm:text-sm font-semibold transition-transform duration-200 hover:scale-[1.02] hover:bg-white/90"
          >
            <span>Bear — Polar Archive</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href={PAPER.route}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.1]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Research Paper</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[20%] bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  );
}