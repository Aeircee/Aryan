export const SITE_URL = "https://aryan-chaudhary-design.vercel.app";

export const PERSON_NAME = "Aryan Chaudhary";

export const VERIFIED_PROFILES = [
  {
    label: "Meilysian",
    href: "https://meilysian.com",
    rel: "noopener noreferrer",
    description: "App company co-founded by Aryan Chaudhary (Co-Founder & CTO)",
  },
  {
    label: "GoodLife",
    href: "https://meilysian.com/#goodlife",
    rel: "noopener noreferrer",
    description: "Meilysian's first app, co-created by Aryan Chaudhary",
  },
  {
    label: "Doctor Codiey",
    href: "https://www.doctorcodiey.in/",
    rel: "noopener noreferrer",
    description: "Platform founded by Aryan Chaudhary",
  },
  {
    label: "GitHub",
    href: "https://github.com/Aeircee",
    rel: "me noopener noreferrer",
    description: "Aryan Chaudhary (Aeircee) on GitHub",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aeircee/",
    rel: "me noopener noreferrer",
    description: "Aryan Chaudhary on LinkedIn",
  },
  {
    label: "Peerlist",
    href: "https://peerlist.io/aryanchaudhary5",
    rel: "me noopener noreferrer",
    description: "Aryan Chaudhary on Peerlist",
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@AryanChaudharyDesign",
    rel: "me noopener noreferrer",
    description: "Aryan Chaudhary on YouTube",
  },
  {
    label: "Behance",
    href: "https://behance.net/aryanchaudhary66",
    rel: "me noopener noreferrer",
    description: "Aryan Chaudhary on Behance",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/aryanchaudharydesign/",
    rel: "me noopener noreferrer",
    description: "Aryan Chaudhary on Instagram (@aryanchaudharydesign)",
  },
  {
    label: "Medium",
    href: "https://medium.com/meilysian",
    rel: "noopener noreferrer",
    description: "Meilysian publication on Medium",
  },
] as const;

export const SAME_AS_URLS = [
  "https://github.com/Aeircee",
  "https://www.linkedin.com/in/aeircee/",
  "https://peerlist.io/aryanchaudhary5",
  "https://youtube.com/@AryanChaudharyDesign",
  "https://behance.net/aryanchaudhary66",
  "https://www.instagram.com/aryanchaudharydesign/",
  "https://meilysian.com",
  "https://www.doctorcodiey.in/",
  "https://medium.com/meilysian",
  "https://github.com/meilysian",
];

export const SITE_DESCRIPTION =
  "Aryan Chaudhary — Designer and developer with 5+ years of experience building high-performance web platforms with Next.js, TypeScript, and 3D web technologies. Co-Founder and CTO of Meilysian, whose first app is GoodLife, and Founder of Doctor Codiey.";

export function buildStructuredData() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const meilysianId = "https://meilysian.com/#organization";
  const goodlifeId = "https://meilysian.com/#goodlife";
  const doctorCodieyId = "https://www.doctorcodiey.in/#organization";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: PERSON_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "en-US",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PERSON_NAME} — Portfolio`,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PERSON_NAME,
        alternateName: ["Aeircee", "aryanchaudharydesign"],
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}/aryan-chaudhary.jpg`,
          width: 1254,
          height: 1254,
          caption:
            "Aryan Chaudhary — Designer, Developer, Co-Founder & CTO of Meilysian",
        },
        jobTitle: "Co-Founder & CTO",
        description: SITE_DESCRIPTION,
        homeLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Jaipur",
            addressRegion: "Rajasthan",
            addressCountry: "IN",
          },
        },
        worksFor: { "@id": meilysianId },
        founder: [{ "@id": meilysianId }, { "@id": doctorCodieyId }],
        knowsAbout: [
          "Next.js",
          "TypeScript",
          "React",
          "3D Web Technologies",
          "Mobile Application Development",
          "Software Architecture",
          "UI/UX Design",
        ],
        sameAs: SAME_AS_URLS,
      },
      {
        "@type": "Organization",
        "@id": meilysianId,
        name: "Meilysian",
        url: "https://meilysian.com",
        description:
          "Independent technology and app company co-founded by Aryan Chaudhary (Co-Founder & CTO) and Mahimna Gor (Co-Founder & CEO), whose first app is GoodLife.",
        location: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Jaipur",
            addressRegion: "Rajasthan",
            addressCountry: "IN",
          },
        },
        founder: [{ "@id": personId }],
        sameAs: [
          "https://github.com/meilysian",
          "https://medium.com/meilysian",
          "https://www.instagram.com/meilysian_official/",
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": goodlifeId,
        name: "GoodLife",
        url: "https://meilysian.com/#goodlife",
        applicationCategory: "HealthApplication",
        operatingSystem: "Android",
        description:
          "Meilysian's first app — an offline-first Android application for daily habits, fitness, and personal wellness, co-created by Aryan Chaudhary.",
        creator: { "@id": personId },
        publisher: { "@id": meilysianId },
      },
      {
        "@type": "Organization",
        "@id": doctorCodieyId,
        name: "Doctor Codiey",
        url: "https://www.doctorcodiey.in/",
        founder: { "@id": personId },
      },
    ],
  };
}
