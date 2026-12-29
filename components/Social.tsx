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
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [bgColor, setBgColor] = useState("#000000");

  // Background Color Change Logic (preserved untouched)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bg = entry.target.getAttribute("data-bg");
            if (bg) setBgColor(bg);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative w-full transition-colors duration-1000 ease-in-out"
      style={{ backgroundColor: bgColor }}
    >
      {/* TOP BLACK TRIGGER ZONE - Mobile pe 15vh, Desktop pe 30vh */}
      <div
        ref={(el) => {
          sectionRefs.current[0] = el;
        }}
        data-bg="#000000"
        className="h-[15vh] md:h-[30vh] w-full"
      />

      {/* Buffer gap - Mobile pe 10vh, Desktop pe 20vh */}
      <div className="h-[10vh] md:h-[20vh] w-full" />

      <div className="w-full">
        {CARDS.map((card, index) => (
          <div key={card.title} className="w-full">
            {/* CARDS WALE TRIGGER ZONE - Mobile pe 75vh, Desktop pe 100vh (h-screen) */}
            <div
              ref={(el) => {
                sectionRefs.current[index + 1] = el;
              }}
              data-bg={card.bg}
              className="flex h-[75vh] md:h-screen w-full items-center justify-center px-4 md:px-0"
            >
              <a
                href={card.link}
                target="_blank"
                rel={card.rel}
                aria-label={card.alt}
                className="block w-[min(88vw,760px)] cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  priority={index === 0}
                  className="h-auto w-full select-none"
                />
              </a>
            </div>

            {/* Gap between cards - Mobile pe 10vh, Desktop pe 30vh */}
            <div className="h-[10vh] md:h-[30vh] w-full" />
          </div>
        ))}
      </div>

      {/* BOTTOM BLACK TRIGGER ZONE — Text Morph (Work / Create / Design / Build / Imagine) */}
      <div
        ref={(el) => {
          sectionRefs.current[CARDS.length + 1] = el;
        }}
        data-bg="#000000"
        className="relative flex h-[78vh] md:h-screen w-full items-center justify-center overflow-hidden px-4"
      >
        <TextMorph
          words={MORPH_WORDS}
          interval={2300}
          className="text-[clamp(58px,16vw,210px)]"
        />
      </div>
    </section>
  );
}
