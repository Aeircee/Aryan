import { PERSON_NAME, SITE_URL } from "@/lib/seo";

export const RESEARCH_ROUTE =
  "/research/prompt-driven-2-5d-character-animation";
export const RESEARCH_INDEX_ROUTE = "/research";

export const PAPER = {
  slug: "prompt-driven-2-5d-character-animation",
  route: RESEARCH_ROUTE,
  url: `${SITE_URL}${RESEARCH_ROUTE}`,
  title:
    "Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces: A Prototype and Evaluation Framework for Automated Character Preparation and Cursor-Aware Interaction",
  shortTitle:
    "Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces",
  subtitle:
    "A Prototype and Evaluation Framework for Automated Character Preparation and Cursor-Aware Interaction",
  author: PERSON_NAME,
  affiliation: "NIMS University",
  department: "Artificial Intelligence and Machine Learning (AIML), NIMS University",
  roles:
    "Creative Director & Designer, Co-Founder & CTO at Meilysian, Founder of Doctor Codiey",
  year: "2026",
  publishedDateIso: "2026-12-12",
  publishedDateTimestamp: "2026-12-12T14:45:45Z",
  publishedDateHighwire: "2026/12/12",
  publishedDateDisplay: "12 December 2026",
  publicationType: "Preprint",
  peerReviewStatus: "Not peer-reviewed (Preprint)",
  repository: "figshare",
  doi: "10.6084/m9.figshare.35305939",
  doiUrl: "https://doi.org/10.6084/m9.figshare.35305939",
  versionedDoi: "10.6084/m9.figshare.35305939.v1",
  figshareRecordUrl:
    "https://figshare.com/articles/preprint/Untitled_Item/35305939?file=72521470",
  pdfUrl: "https://ndownloader.figshare.com/files/72521470",
  pdfFilename: "Character-Animation-Revised.pdf",
  pdfPages: 10,
  language: "en",
  abstract:
    "Integrating a pointer-responsive portrait into a website requires preserving both the artwork and the behavior of the host page. This paper proposes a workflow in which a multimodal agent receives one raster image and one instruction, prepares a layered rig and integrates it into a responsive page. The author reports a preliminary functional check of a website generated from a single prompt in Google Antigravity. Source inspection identifies per-eye tracking, damped head motion and blinking. The code uses yaw and pitch where the planar design specifies tilt. The extent of automated layer preparation remains unverified. A paired evaluation would compare manual and agent-assisted builds, record human repairs and assess visual defects, response timing and page behavior. The comparative and participant studies remain prospective.",
  keywords: [
    "2.5D animation",
    "image decomposition",
    "gaze control",
    "multimodal agents",
    "web interfaces",
  ],
  researchQuestions: [
    {
      id: "RQ1",
      question:
        "How reliably can the agent prepare usable layers across styles and degrees of occlusion?",
    },
    {
      id: "RQ2",
      question:
        "Can bounded pupil motion and a delayed head tilt convey gaze without a 3D mesh?",
    },
    {
      id: "RQ3",
      question:
        "How often does one instruction yield a working page change with no human edits?",
    },
    {
      id: "RQ4",
      question:
        "Relative to manual authoring, what changes in effort, visual quality, usability and runtime cost?",
    },
  ],
  workflowStages: [
    "1. Inspect image (Landmarks and suitability)",
    "2. Separate layers (Masks, fills and offsets)",
    "3. Prepare rig (Parents, pivots and limits)",
    "4. Map the pointer (Gaze targets and head tilt)",
    "5. Add idle motion (Blink, breath and return)",
    "6. Integrate on site (HTML, CSS and JavaScript)",
    "7. Validate patch (Pose, timing and site tests)",
  ],
  citationPlain:
    "Chaudhary, Aryan (2026). Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces: A Prototype and Evaluation Framework for Automated Character Preparation and Cursor-Aware Interaction. figshare. Preprint. https://doi.org/10.6084/m9.figshare.35305939",
  citationBibtex: `@misc{chaudhary2026promptdriven25d,
  author       = {Chaudhary, Aryan},
  title        = {Prompt-Driven Orchestration of Single-Image 2.5D Character Animation for Web Interfaces: A Prototype and Evaluation Framework for Automated Character Preparation and Cursor-Aware Interaction},
  year         = {2026},
  month        = dec,
  publisher    = {figshare},
  howpublished = {Preprint},
  doi          = {10.6084/m9.figshare.35305939},
  url          = {https://doi.org/10.6084/m9.figshare.35305939}
}`,
} as const;

export function buildScholarlyArticleJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "@id": `${PAPER.url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": PAPER.url,
    },
    url: PAPER.url,
    headline: PAPER.title,
    name: PAPER.title,
    abstract: PAPER.abstract,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PAPER.author,
      url: SITE_URL,
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: PAPER.affiliation,
      },
    },
    datePublished: PAPER.publishedDateIso,
    inLanguage: PAPER.language,
    isAccessibleForFree: true,
    creativeWorkStatus: PAPER.publicationType,
    genre: PAPER.publicationType,
    keywords: [...PAPER.keywords],
    identifier: {
      "@type": "PropertyValue",
      propertyID: "DOI",
      value: PAPER.doi,
    },
    sameAs: [PAPER.doiUrl, PAPER.figshareRecordUrl],
    publisher: {
      "@type": "Organization",
      name: PAPER.repository,
      url: "https://figshare.com",
    },
    encoding: {
      "@type": "MediaObject",
      contentUrl: PAPER.pdfUrl,
      encodingFormat: "application/pdf",
      name: PAPER.pdfFilename,
    },
  };
}
