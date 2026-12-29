import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";
import {
  PERSON_NAME,
  SITE_DESCRIPTION,
  SITE_URL,
  buildStructuredData,
} from "@/lib/seo";

const sfProDisplay = localFont({
  src: [
    { path: "../assets/fonts/SF-Pro-Display-Light.otf", weight: "300", style: "normal" },
    { path: "../assets/fonts/SF-Pro-Display-Regular.otf", weight: "400", style: "normal" },
    { path: "../assets/fonts/SF-Pro-Display-Medium.otf", weight: "500", style: "normal" },
    { path: "../assets/fonts/SF-Pro-Display-Semibold.otf", weight: "600", style: "normal" },
    { path: "../assets/fonts/SF-Pro-Display-Bold.otf", weight: "700", style: "normal" },
    { path: "../assets/fonts/SF-Pro-Display-Heavy.otf", weight: "800", style: "normal" },
    { path: "../assets/fonts/SF-Pro-Display-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
});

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
    "Software Engineer",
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
    <html lang="en" className={cn("antialiased", "font-sans", sfProDisplay.variable)} suppressHydrationWarning>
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