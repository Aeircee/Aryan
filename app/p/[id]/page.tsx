import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AstraGuideView from "../components/AstraGuideView";
import DownloadView from "../components/DownloadView";
import PromptCopyView from "../components/PromptCopyView";
import { PROMPT_PAGES } from "../data";

interface PromptPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return Object.keys(PROMPT_PAGES).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: PromptPageProps): Promise<Metadata> {
  const { id } = await params;
  const entry = PROMPT_PAGES[id];

  if (!entry) {
    return { title: "Not Found — Aryan Chaudhary" };
  }

  if (entry.kind === "guide" || entry.kind === "download") {
    return {
      title: { absolute: entry.metaTitle },
      description: entry.description,
      alternates: {
        canonical: `/p/${id}`,
      },
      openGraph: {
        type: "article",
        title: entry.metaTitle,
        description: entry.description,
        url: `/p/${id}`,
      },
      twitter: {
        card: "summary_large_image",
        title: entry.metaTitle,
        description: entry.description,
      },
    };
  }

  return {
    title: `${entry.title} #${id} — Aryan Chaudhary`,
    description: entry.description,
  };
}

export default async function PromptIdPage({ params }: PromptPageProps) {
  const { id } = await params;
  const entry = PROMPT_PAGES[id];

  if (!entry) {
    notFound();
  }

  if (entry.kind === "guide") {
    return <AstraGuideView guide={entry.guide} />;
  }

  if (entry.kind === "download") {
    return (
      <DownloadView
        title={entry.title}
        subtitle={entry.subtitle}
        meta={entry.meta}
        buttonLabel={entry.buttonLabel}
        href={entry.href}
        fileName={entry.fileName}
      />
    );
  }

  return <PromptCopyView title={entry.title} items={entry.items} />;
}
