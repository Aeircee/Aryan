import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import {
  PERSON_NAME,
  SITE_DESCRIPTION,
  SITE_URL,
  buildStructuredData,
} from "@/lib/seo";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PERSON_NAME} — Designer, Developer & CTO of Meilysian`,
    template: `%s | ${PERSON_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Aryan Chaudhary",
    "Aeircee",
    "aryanchaudharydesign",
    "Meilysian",
    "GoodLife",
    "GoodLife app",
    "Doctor Codiey",
    "Co-Founder and CTO of Meilysian",
    "Designer and Developer",
    "Next.js Developer",
    "TypeScript",
    "3D Web Technologies",
    "Jaipur Software Engineer",
  ],
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Aryan",
    lastName: "Chaudhary",
    username: "Aeircee",
    url: SITE_URL,
    siteName: PERSON_NAME,
    title: `${PERSON_NAME} — Designer, Developer & Co-Founder & CTO of Meilysian`,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON_NAME} — Designer, Developer & Co-Founder & CTO of Meilysian`,
    description: SITE_DESCRIPTION,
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = buildStructuredData();

  return (
    // 'h-full' hata diya hai taaki height restrict na ho
    <html lang="en" className={cn("antialiased", "font-sans", geist.variable)} suppressHydrationWarning>
      <body className="min-h-screen bg-black text-white font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {/* Yahan {children} hona bohot zaroori hai! */}
        {children}
      </body>
    </html>
  );
}