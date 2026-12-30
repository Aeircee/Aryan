"use client";

import { useEffect } from "react";
import Component0 from "@/components/Component0";
import Intro from "@/components/intro";
import Social from "@/components/Social";
import Work from "@/components/Work";
import ConnectWithMe from "@/components/ConnectWithMe";
import Footer from "@/components/Footer";
export default function Home() {
  useEffect(() => {
    // Use native touch momentum scrolling on phones/tablets so horizontal
    // snap carousels and Framer Motion useScroll animations stay responsive.
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let scroll: any;
    let cancelled = false;

    import("locomotive-scroll").then((locomotiveModule) => {
      if (cancelled) return;
      scroll = new locomotiveModule.default();
    });

    return () => {
      cancelled = true;
      if (scroll) scroll.destroy();
    };
  }, []);

  return (
    // Yahan se 'overflow-hidden' aur 'data-scroll-container' hata diya hai
    <main className="relative isolate w-full bg-black font-sans">
      <Component0 />
      <Intro />
      <Social />
      <Work />
      <ConnectWithMe />
      <Footer />
    </main>
  );
}