import Link from "next/link";
import { ArrowUpRight, BookOpen, Download } from "lucide-react";
import { PAPER, RESEARCH_INDEX_ROUTE } from "@/lib/research";

export default function Research() {
  return (
    <section
      id="research"
      aria-labelledby="homepage-research-heading"
      className="w-full bg-black border-t border-white/10 px-6 md:px-16 py-24 md:py-32 text-white"
    >
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Research &amp; Preprints
            </p>
            <h2
              id="homepage-research-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
            >
              Research
            </h2>
          </div>

          <Link
            href={RESEARCH_INDEX_ROUTE}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/60 hover:text-white transition-colors"
          >
            <span>All publications</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 md:p-10 space-y-6 transition-colors hover:border-white/20">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/65">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-white/90 font-medium">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PAPER.publicationType}</span>
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              {PAPER.year}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              {PAPER.affiliation}
            </span>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xl sm:text-2xl md:text-[1.65rem] font-bold tracking-tight leading-snug text-white">
              <Link
                href={PAPER.route}
                className="hover:underline decoration-white/40 underline-offset-4"
              >
                {PAPER.shortTitle}
              </Link>
            </h3>
            <p className="text-sm sm:text-base text-white/70 leading-snug">
              {PAPER.subtitle}
            </p>
            <p className="text-sm text-white/55">
              {PAPER.author} · {PAPER.department} · DOI: {PAPER.doi}
            </p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-white/70 line-clamp-4">
            {PAPER.abstract}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <Link
              href={PAPER.route}
              className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-xs sm:text-sm font-semibold transition-transform duration-200 hover:scale-[1.02] hover:bg-white/90"
            >
              <span>Read Publication</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={PAPER.hostedPdfRoute}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.1]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Direct PDF</span>
            </a>

            <a
              href={PAPER.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-white/85 transition-colors hover:border-white/40 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF (Figshare)</span>
            </a>

            <a
              href={PAPER.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs sm:text-sm text-white/70 transition-colors hover:border-white/35 hover:text-white"
            >
              <span>Figshare DOI</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
