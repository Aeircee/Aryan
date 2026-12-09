import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PromptCopyView from "../components/PromptCopyView";
import { PROMPT_SETS } from "../data";

interface PromptPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return Object.keys(PROMPT_SETS).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: PromptPageProps): Promise<Metadata> {
  const { id } = await params;
  const promptSet = PROMPT_SETS[id];

  if (!promptSet) {
    return { title: "Not Found — Aryan Chaudhary" };
  }

  return {
    title: `${promptSet.title} #${id} — Aryan Chaudhary`,
    description: `${promptSet.title} collection #${id}`,
  };
}

export default async function PromptIdPage({ params }: PromptPageProps) {
  const { id } = await params;
  const promptSet = PROMPT_SETS[id];

  if (!promptSet) {
    notFound();
  }

  return <PromptCopyView title={promptSet.title} items={promptSet.items} />;
}
