import type { MetadataRoute } from "next";
import { PAPER, RESEARCH_INDEX_ROUTE } from "@/lib/research";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}${RESEARCH_INDEX_ROUTE}`,
      lastModified: new Date(PAPER.publishedDateTimestamp),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: PAPER.url,
      lastModified: new Date(PAPER.publishedDateTimestamp),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: PAPER.hostedPdfUrl,
      lastModified: new Date(PAPER.publishedDateTimestamp),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/bear`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];
}
