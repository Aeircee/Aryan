import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Download } from "lucide-react";
import Footer from "@/components/Footer";
import { PAPER, RESEARCH_INDEX_ROUTE } from "@/lib/research";
import { PERSON_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Research",
  description: `Research preprints and publications by ${PERSON_NAME} (${PAPER.affiliation}).`,
  alternates: {
    canonical: RESEARCH_INDEX_ROUTE,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${RESEARCH_INDEX_ROUTE}`,
    title: `Research | ${PERSON_NAME}`,
    description: `Research preprints and publications by ${PERSON_NAME}.`,
    siteName: PERSON_NAME,
    locale: "en_US",
  },
};

export default function ResearchIndexPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col">
      <header className="w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 md:px-10 py-5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Aryan Chaudhary</span>
          </Link>
          <span className="text-xs uppercase tracking-[0.18em] text-white/50">
            Research
          </span>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-5xl px-6 md:px-10 py-14 md:py-20 space-y-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
            Publications &amp; Preprints
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Research
          </h1>
          <p className="text-sm sm:text-base text-white/65 max-w-2xl">
            Publicly archived preprints and technical work by {PERSON_NAME} (
            {PAPER.affiliation}).
          </p>
        </div>

        <article className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-white/90 font-medium">
              <BookOpen className="h-3 w-3" aria-hidden="true" />
              {PAPER.publicationType}
            </span>
            <span>{PAPER.publishedDateDisplay}</span>
            <span aria-hidden="true">·</span>
            <span>{PAPER.affiliation}</span>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
              <Link
                href={PAPER.route}
                className="hover:underline underline-offset-4 decoration-white/40"
              >
                {PAPER.shortTitle}
              </Link>
            </h2>
            <p className="text-sm sm:text-base text-white/65 leading-snug">
              {PAPER.subtitle}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-white/70">
            {PAPER.abstract}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={PAPER.route}
              className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2 text-xs sm:text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              <span>Read Publication Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <a
              href={PAPER.hostedPdfRoute}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs sm:text-sm text-white hover:border-white/45 transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Direct PDF</span>
            </a>

            <a
              href={PAPER.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs sm:text-sm text-white/85 hover:border-white/40 hover:text-white transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Figshare PDF</span>
            </a>

            <a
              href={PAPER.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs sm:text-sm text-white/70 hover:border-white/35 hover:text-white transition-colors"
            >
              <span>DOI: {PAPER.doi}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
