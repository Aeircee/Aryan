"use client";

import React from "react";
import StaggeredText from "./StaggeredText";

export default function ConnectWithMe() {
  return (
    <section
      aria-label="Connect with Aryan Chaudhary"
      className="flex min-h-[44svh] w-full items-center justify-center bg-transparent py-14 md:min-h-[78vh] md:py-24"
    >
      <a
        href="https://www.instagram.com/aryanchaudharydesign/"
        target="_blank"
        rel="me noopener noreferrer"
        aria-label="Connect with Aryan Chaudhary on Instagram (@aryanchaudharydesign)"
        className="flex h-[clamp(142px,30vw,390px)] w-[95%] items-center justify-center rounded-full bg-[#FE5300] px-6 md:px-8 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
      >
        <StaggeredText
          as="h2"
          text="Connect"
          splitBy="chars"
          stagger={0.048}
          duration={0.62}
          className="font-sans text-[clamp(3.3rem,15.8vw,15rem)] font-bold leading-none tracking-[-0.04em] text-white select-none"
        />
      </a>
    </section>
  );
}
