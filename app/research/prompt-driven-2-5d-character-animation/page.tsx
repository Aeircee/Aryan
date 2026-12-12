import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";
import Footer from "@/components/Footer";
import {
  PAPER,
  RESEARCH_INDEX_ROUTE,
  buildScholarlyArticleJsonLd,
} from "@/lib/research";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: PAPER.title,
  description: PAPER.abstract,
  keywords: [...PAPER.keywords],
  authors: [{ name: PAPER.author, url: SITE_URL }],
  alternates: {
    canonical: PAPER.route,
  },
  openGraph: {
    type: "article",
    url: PAPER.url,
    title: PAPER.title,
    description: PAPER.abstract,
    publishedTime: PAPER.publishedDateTimestamp,
    authors: [PAPER.author],
    tags: [...PAPER.keywords],
    siteName: PAPER.author,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: PAPER.title,
    description: PAPER.abstract,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    citation_title: PAPER.title,
    citation_author: PAPER.author,
    citation_author_institution: PAPER.affiliation,
    citation_publication_date: PAPER.publishedDateHighwire,
    citation_online_date: PAPER.publishedDateHighwire,
    citation_pdf_url: PAPER.pdfUrl,
    citation_abstract: PAPER.abstract,
    citation_doi: PAPER.doi,
    citation_keywords: PAPER.keywords.join("; "),
    citation_language: PAPER.language,
    citation_public_url: PAPER.url,
  },
};

export default function ResearchPublicationPage() {
  const jsonLd = buildScholarlyArticleJsonLd();

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 md:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-3 text-xs sm:text-sm text-white/60"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Aryan Chaudhary</span>
            </Link>
            <span className="text-white/25" aria-hidden="true">
              /
            </span>
            <Link
              href={RESEARCH_INDEX_ROUTE}
              className="hover:text-white transition-colors"
            >
              Research
            </Link>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium tracking-wide text-white/80">
            <BookOpen className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
            <span>{PAPER.publicationType} · Not Peer-Reviewed</span>
          </span>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-5xl px-6 md:px-10 py-14 md:py-20 space-y-14">
        <article
          itemScope
          itemType="https://schema.org/ScholarlyArticle"
          className="space-y-12"
        >
          {/* Header & Title */}
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/60">
              <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-white/90 font-medium">
                {PAPER.publicationType}
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                {PAPER.year} · {PAPER.publishedDateDisplay}
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                Archived on figshare
              </span>
            </div>

            <h1
              itemProp="headline"
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.15] text-white"
            >
              {PAPER.title}
            </h1>

            <div className="space-y-1.5 text-sm sm:text-base text-white/80">
              <p itemProp="author" itemScope itemType="https://schema.org/Person">
                <span itemProp="name" className="font-semibold text-white">
                  {PAPER.author}
                </span>
              </p>
              <p className="text-white/60 text-sm">
                {PAPER.department}
              </p>
              <p className="text-white/45 text-xs sm:text-sm">
                {PAPER.roles}
              </p>
            </div>

            {/* Primary Action Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={PAPER.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-sm font-semibold transition-transform duration-200 hover:scale-[1.02] hover:bg-white/90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>

              <a
                href={PAPER.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.08]"
              >
                <span>DOI: {PAPER.doi}</span>
                <ArrowUpRight className="h-4 w-4 text-white/70" aria-hidden="true" />
              </a>

              <a
                href={PAPER.figshareRecordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/75 transition-colors hover:border-white/35 hover:text-white"
              >
                <FileText className="h-4 w-4 text-white/60" aria-hidden="true" />
                <span>Figshare Record</span>
                <ExternalLink className="h-3.5 w-3.5 text-white/50" aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* Abstract */}
          <section
            aria-labelledby="abstract-heading"
            className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-4"
          >
            <h2
              id="abstract-heading"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55"
            >
              Abstract
            </h2>
            <p
              itemProp="abstract"
              className="text-base sm:text-[1.0625rem] leading-[1.75] text-white/85"
            >
              {PAPER.abstract}
            </p>

            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-white/45 mr-1">
                Keywords:
              </span>
              {PAPER.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/75"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </section>

          {/* Framework Scope & Research Questions (strictly from the paper) */}
          <section
            aria-labelledby="scope-heading"
            className="grid gap-6 md:grid-cols-2"
          >
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 space-y-4">
              <h2
                id="scope-heading"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55"
              >
                Research Questions (Proposed Evaluation)
              </h2>
              <dl className="space-y-3 text-sm leading-relaxed">
                {PAPER.researchQuestions.map((item) => (
                  <div key={item.id} className="space-y-0.5">
                    <dt className="font-semibold text-white">{item.id}</dt>
                    <dd className="text-white/70">{item.question}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
                Proposed Seven-Stage Workflow
              </h2>
              <ol className="space-y-2.5 text-sm leading-relaxed text-white/75">
                {PAPER.workflowStages.map((stage) => (
                  <li key={stage}>{stage}</li>
                ))}
              </ol>
              <p className="pt-2 border-t border-white/10 text-xs text-white/50 leading-relaxed">
                Status note: Source inspection covers a single-prompt prototype
                demonstration in Google Antigravity; automated layer preparation
                extent, comparative paired evaluations, and participant studies
                remain prospective.
              </p>
            </div>
          </section>

          {/* Complete Bibliographic Metadata */}
          <section
            aria-labelledby="metadata-heading"
            className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-5"
          >
            <h2
              id="metadata-heading"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55"
            >
              Bibliographic Metadata
            </h2>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <div className="space-y-1 border-b border-white/10 pb-3">
                <dt className="text-xs text-white/45">Author</dt>
                <dd className="text-white/90 font-medium">{PAPER.author}</dd>
              </div>

              <div className="space-y-1 border-b border-white/10 pb-3">
                <dt className="text-xs text-white/45">Affiliation</dt>
                <dd className="text-white/90">{PAPER.department}</dd>
              </div>

              <div className="space-y-1 border-b border-white/10 pb-3">
                <dt className="text-xs text-white/45">Publication Type</dt>
                <dd className="text-white/90">{PAPER.peerReviewStatus}</dd>
              </div>

              <div className="space-y-1 border-b border-white/10 pb-3">
                <dt className="text-xs text-white/45">Publication Date</dt>
                <dd className="text-white/90">
                  <time dateTime={PAPER.publishedDateIso}>
                    {PAPER.publishedDateDisplay}
                  </time>{" "}
                  ({PAPER.year})
                </dd>
              </div>

              <div className="space-y-1 border-b border-white/10 pb-3">
                <dt className="text-xs text-white/45">DOI</dt>
                <dd className="text-white/90 break-all">
                  <a
                    href={PAPER.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {PAPER.doiUrl}
                  </a>{" "}
                  <span className="text-xs text-white/50">
                    (v1: {PAPER.versionedDoi})
                  </span>
                </dd>
              </div>

              <div className="space-y-1 border-b border-white/10 pb-3">
                <dt className="text-xs text-white/45">Repository &amp; File</dt>
                <dd className="text-white/90">
                  figshare · {PAPER.pdfFilename} ({PAPER.pdfPages} pages, PDF)
                </dd>
              </div>

              <div className="space-y-1 border-b border-white/10 pb-3 sm:col-span-2">
                <dt className="text-xs text-white/45">Direct PDF URL</dt>
                <dd className="text-white/90 break-all">
                  <a
                    href={PAPER.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {PAPER.pdfUrl}
                  </a>
                </dd>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <dt className="text-xs text-white/45">Original Figshare Item</dt>
                <dd className="text-white/90 break-all">
                  <a
                    href={PAPER.figshareRecordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {PAPER.figshareRecordUrl}
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          {/* Citation Formats */}
          <section
            aria-labelledby="cite-heading"
            className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 space-y-5"
          >
            <h2
              id="cite-heading"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55"
            >
              Cite This Preprint
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-white/45">Plain Text Citation</p>
                <p className="rounded-2xl border border-white/10 bg-black/60 p-4 text-xs sm:text-sm leading-relaxed text-white/80 select-all">
                  {PAPER.citationPlain}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-white/45">BibTeX</p>
                <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/60 p-4 text-xs leading-relaxed text-white/80 font-mono select-all">
                  {PAPER.citationBibtex}
                </pre>
              </div>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
