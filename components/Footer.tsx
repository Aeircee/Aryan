import React from "react";
import Link from "next/link";
import { RESEARCH_ROUTE } from "@/lib/research";
import { PERSON_NAME, VERIFIED_PROFILES } from "@/lib/seo";

export default function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/10 px-6 md:px-16 py-12 text-white/60">
      <div className="mx-auto max-w-5xl flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5 text-sm">
          <p className="text-white/90 font-medium tracking-tight">
            {PERSON_NAME}
          </p>
          <p className="text-xs sm:text-sm text-white/50">
            Designer &amp; Developer · Co-Founder &amp; CTO, Meilysian (GoodLife) ·
            Founder, Doctor Codiey
          </p>
        </div>

        <nav
          aria-label="Verified Profiles and Ventures"
          className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm"
        >
          <Link
            href={RESEARCH_ROUTE}
            title="Research Preprint: Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces"
            className="text-white/75 font-medium transition-colors hover:text-white"
          >
            Research
          </Link>
          {VERIFIED_PROFILES.map((profile) => (
            <a
              key={profile.label}
              href={profile.href}
              target="_blank"
              rel={profile.rel}
              title={profile.description}
              className="text-white/55 transition-colors hover:text-white"
            >
              {profile.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
