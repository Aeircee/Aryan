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
  title: PAPER.shortTitle,
  description: PAPER.seoDescription,
  keywords: [...PAPER.keywords],
  authors: [{ name: PAPER.author, url: SITE_URL }],
  alternates: {
    canonical: PAPER.route,
  },
  openGraph: {
    type: "article",
    url: PAPER.url,
    title: `${PAPER.shortTitle} — ${PAPER.subtitle}`,
    description: PAPER.seoDescription,
    publishedTime: PAPER.publishedDateTimestamp,
    authors: [PAPER.author],
    tags: [...PAPER.keywords],
    siteName: PAPER.author,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: PAPER.shortTitle,
    description: PAPER.seoDescription,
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
    citation_pdf_url: PAPER.hostedPdfUrl,
    citation_fulltext_html_url: PAPER.url,
    citation_abstract: PAPER.abstract,
    citation_doi: PAPER.doi,
    citation_keywords: PAPER.keywords.join("; "),
    citation_language: PAPER.language,
    citation_public_url: PAPER.url,
  },
};

function DataTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
      <table className="w-full border-collapse text-left text-xs sm:text-sm">
        <caption className="border-b border-white/10 bg-white/[0.03] px-4 py-3 text-left text-xs font-medium text-white/75">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.02]">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-3 font-semibold text-white"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map((row, idx) => (
            <tr key={idx} className="align-top">
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={
                    cellIdx === 0
                      ? "px-4 py-3 font-medium text-white/95 whitespace-nowrap"
                      : "px-4 py-3 text-white/75 leading-relaxed"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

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

      <header className="w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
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

          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium tracking-wide text-white/85">
            <BookOpen className="h-3.5 w-3.5 text-white/70" aria-hidden="true" />
            <span>{PAPER.publicationType} · Not Peer-Reviewed</span>
          </span>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-4xl px-6 sm:px-10 py-12 sm:py-16 space-y-12">
        <article
          itemScope
          itemType="https://schema.org/ScholarlyArticle"
          className="space-y-12"
        >
          {/* Header & Title */}
          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/65">
              <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-white/95 font-medium">
                {PAPER.publicationType}
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                {PAPER.publishedDateDisplay}
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                {PAPER.pdfPages} Pages
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1">
                Archived on figshare
              </span>
            </div>

            <div className="space-y-3">
              <h1
                itemProp="headline"
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.15] text-white"
              >
                {PAPER.shortTitle}
              </h1>
              <p
                itemProp="alternativeHeadline"
                className="text-base sm:text-lg md:text-xl font-normal leading-snug text-white/70"
              >
                {PAPER.subtitle}
              </p>
            </div>

            <div className="space-y-1.5 text-sm sm:text-base text-white/80">
              <p itemProp="author" itemScope itemType="https://schema.org/Person">
                <span itemProp="name" className="font-semibold text-white">
                  {PAPER.author}
                </span>
              </p>
              <p className="text-white/65 text-sm">{PAPER.department}</p>
              <p className="text-white/45 text-xs sm:text-sm">{PAPER.roles}</p>
            </div>

            {/* Primary Action Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={PAPER.hostedPdfRoute}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-sm font-semibold transition-transform duration-200 hover:scale-[1.02] hover:bg-white/90"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Open Direct PDF</span>
              </a>

              <a
                href={PAPER.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/45 hover:bg-white/[0.1]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF (Figshare)</span>
              </a>

              <a
                href={PAPER.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm text-white/85 transition-colors hover:border-white/35 hover:text-white"
              >
                <span>DOI: {PAPER.doi}</span>
                <ArrowUpRight className="h-4 w-4 text-white/70" aria-hidden="true" />
              </a>

              <a
                href={PAPER.figshareRecordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-white/70 transition-colors hover:border-white/35 hover:text-white"
              >
                <span>Figshare Record</span>
                <ExternalLink className="h-3.5 w-3.5 text-white/50" aria-hidden="true" />
              </a>
            </div>
          </header>

          {/* Abstract */}
          <section
            aria-labelledby="abstract-heading"
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 space-y-4"
          >
            <h2
              id="abstract-heading"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55"
            >
              Abstract
            </h2>
            <p
              itemProp="abstract"
              className="text-base sm:text-[1.0625rem] leading-[1.78] text-white/90"
            >
              {PAPER.abstract}
            </p>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-white/45 mr-1">
                Keywords:
              </span>
              {PAPER.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/80"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </section>

          {/* Embedded PDF Viewer */}
          <section
            aria-labelledby="pdf-viewer-heading"
            className="rounded-3xl border border-white/15 bg-[#0c0c0e] overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80">
                <FileText className="h-4 w-4 text-white/60" aria-hidden="true" />
                <h2 id="pdf-viewer-heading" className="font-medium text-white">
                  Preprint PDF ({PAPER.pdfPages} Pages)
                </h2>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <a
                  href={PAPER.hostedPdfRoute}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/80 hover:text-white underline underline-offset-4 decoration-white/30"
                >
                  <span>Open PDF in New Tab</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PAPER.hostedPdfRoute}
                  download={PAPER.pdfFilename}
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-white/85 hover:border-white/40 hover:text-white transition-colors"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  <span>Save PDF</span>
                </a>
              </div>
            </div>

            <div className="w-full h-[78vh] min-h-[560px] max-h-[960px] bg-neutral-950">
              <iframe
                src={`${PAPER.hostedPdfRoute}#view=FitH`}
                title={PAPER.title}
                className="w-full h-full border-0"
              />
            </div>
          </section>

          {/* Full Paper Text (Exact HTML Version) */}
          <section
            aria-labelledby="full-paper-heading"
            className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10 space-y-10"
          >
            <div className="border-b border-white/10 pb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                  Full Manuscript Text
                </p>
                <h2
                  id="full-paper-heading"
                  className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-white"
                >
                  Complete Preprint Content
                </h2>
              </div>
              <span className="text-xs text-white/50">
                Preprint, {PAPER.publishedDateDisplay}
              </span>
            </div>

            <div className="space-y-9">
              {PAPER.sections.map((section) => (
                <section key={section.number} className="space-y-4">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                    {section.number}. {section.title}
                  </h3>

                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base leading-[1.78] text-white/80"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.number === "10" && (
                    <DataTable
                      caption={PAPER.tables.table1.caption}
                      headers={PAPER.tables.table1.headers}
                      rows={PAPER.tables.table1.rows}
                    />
                  )}

                  {section.number === "11" && (
                    <DataTable
                      caption={PAPER.tables.table2.caption}
                      headers={PAPER.tables.table2.headers}
                      rows={PAPER.tables.table2.rows}
                    />
                  )}

                  {"subsections" in section &&
                    section.subsections?.map((sub) => (
                      <div key={sub.number} className="pt-2 space-y-3">
                        <h4 className="text-base sm:text-lg font-semibold text-white/95">
                          {sub.number} {sub.title}
                        </h4>
                        {sub.paragraphs.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-sm sm:text-base leading-[1.78] text-white/75"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    ))}
                </section>
              ))}

              {/* References */}
              <section className="pt-4 border-t border-white/10 space-y-4">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  16. References
                </h3>
                <p className="text-xs sm:text-sm text-white/55">
                  Online sources were checked on 12 December 2026. Where a
                  proceedings paper and a preprint coexist, the citation
                  identifies the published version.
                </p>
                <ol className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-white/75">
                  {PAPER.references.map((ref) => (
                    <li key={ref}>{ref}</li>
                  ))}
                </ol>
              </section>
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
                <dt className="text-xs text-white/45">Direct PDF (This Domain)</dt>
                <dd className="text-white/90 break-all">
                  <a
                    href={PAPER.hostedPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    {PAPER.hostedPdfUrl}
                  </a>
                </dd>
              </div>

              <div className="space-y-1 border-b border-white/10 pb-3 sm:col-span-2">
                <dt className="text-xs text-white/45">Figshare PDF Download</dt>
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
