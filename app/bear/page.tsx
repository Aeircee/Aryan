import type { Metadata } from "next";
import { PERSON_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const BEAR_TITLE = "Bear — Series 01 Polar Archive";
const BEAR_DESCRIPTION =
  "Interactive 2.5D character portrait of Bear (Series 01 · Polar Archive) with real-time WebGL Z-axis head turning, eye tracking, and curved-lid blinking by Aryan Chaudhary Design.";

export const metadata: Metadata = {
  title: BEAR_TITLE,
  description: BEAR_DESCRIPTION,
  alternates: {
    canonical: "/bear",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/bear`,
    title: `${BEAR_TITLE} | ${PERSON_NAME}`,
    description: BEAR_DESCRIPTION,
    siteName: PERSON_NAME,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BEAR_TITLE} | ${PERSON_NAME}`,
    description: BEAR_DESCRIPTION,
  },
};

export default function BearPage() {
  return (
    <main className="fixed inset-0 h-dvh w-screen overflow-hidden bg-[#c2335c]">
      <iframe
        src="/bear/index.html"
        title="Bear — Series 01 Polar Archive"
        className="block h-full w-full border-0 bg-[#c2335c]"
        allow="fullscreen"
      />
    </main>
  );
}
