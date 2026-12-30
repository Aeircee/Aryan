"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";

import githubImg from "../assets/images/github.png";
import linkedinImg from "../assets/images/linkedin.png";
import dccImg from "../assets/images/dcc.png";
import TextMorph from "./TextMorph";

type Card = {
  title: string;
  alt: string;
  image: StaticImageData;
  bg: string;
  link: string;
  rel: string;
};

const CARDS: Card[] = [
  {
    title: "GitHub",
    alt: "Aryan Chaudhary on GitHub (Aeircee)",
    image: githubImg,
    bg: "#4fbf3c",
    link: "https://github.com/Aeircee",
    rel: "me noopener noreferrer",
  },
  {
    title: "LinkedIn",
    alt: "Aryan Chaudhary on LinkedIn",
    image: linkedinImg,
    bg: "#1caffe",
    link: "https://www.linkedin.com/in/aeircee/",
    rel: "me noopener noreferrer",
  },
  {
    title: "Doctor Codiey",
    alt: "Doctor Codiey — Founded by Aryan Chaudhary",
    image: dccImg,
    bg: "#f6f1e8",
    link: "https://www.doctorcodiey.in/",
    rel: "noopener noreferrer",
  },
];

const MORPH_WORDS = ["Work", "Create", "Design", "Build", "Imagine"];

export default function Social() {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [bgColor, setBgColor] = useState("#000000");

  // Smooth full-viewport color wash: transitions the entire screen background
  // based on whichever card currently owns the viewport center, eliminating any
  // hard horizontal "section" seams between Intro, Social cards, and Work.
  useEffect(() => {
    let rafId = 0;

    const updateBg = () => {
      rafId = 0;
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const wrapRect = wrapper.getBoundingClientRect();
      const midY = window.innerHeight * 0.5;

      // Only tint the viewport while inside the Social band
      if (wrapRect.top > midY || wrapRect.bottom < midY) {
        setBgColor("#000000");
        return;
      }

      let bestColor = "#000000";
      let bestDist = Infinity;

      for (const el of sectionRefs.current) {
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - midY);
        if (dist < bestDist) {
          bestDist = dist;
          bestColor = el.getAttribute("data-bg") || "#000000";
        }
      }

      setBgColor(bestColor);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateBg);
    };

    updateBg();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const isTinted = bgColor !== "#000000";

  return (
    <>
      {/* Full-viewport seamless color backdrop — sits above main's black base
          and below all section content, eliminating horizontal section seams */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 transition-[background-color,opacity] duration-700 ease-out"
        style={{
          backgroundColor: bgColor,
          opacity: isTinted ? 1 : 0,
        }}
      />

      <section ref={wrapperRef} className="relative w-full bg-transparent">
        {/* TOP BLACK TRIGGER ZONE */}
        <div
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          data-bg="#000000"
          className="h-[10vh] md:h-[26vh] w-full"
        />

        <div className="w-full">
          {CARDS.map((card, index) => (
            <div key={card.title} className="w-full">
              {/* CARDS TRIGGER ZONE — generous centered viewport framing */}
              <div
                ref={(el) => {
                  sectionRefs.current[index + 1] = el;
                }}
                data-bg={card.bg}
                className="flex min-h-[64svh] md:h-screen w-full items-center justify-center px-5 md:px-0 py-8 md:py-0"
              >
                <a
                  href={card.link}
                  target="_blank"
                  rel={card.rel}
                  aria-label={card.alt}
                  className="block w-[min(90vw,760px)] cursor-pointer transition-transform duration-300 md:hover:scale-[1.02]"
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    priority={index === 0}
                    className="h-auto w-full select-none rounded-[20px] md:rounded-none"
                  />
                </a>
              </div>

              {/* Gap between cards */}
              <div className="h-[10vh] md:h-[26vh] w-full" />
            </div>
          ))}
        </div>

        {/* BOTTOM BLACK TRIGGER ZONE — Text Morph (Work / Create / Design / Build / Imagine) */}
        <div
          ref={(el) => {
            sectionRefs.current[CARDS.length + 1] = el;
          }}
          data-bg="#000000"
          className="relative flex min-h-[48svh] md:h-screen w-full items-center justify-center overflow-hidden px-4"
        >
          <TextMorph
            words={MORPH_WORDS}
            interval={2300}
            className="text-[clamp(56px,16vw,210px)]"
          />
        </div>
      </section>
    </>
  );
}
