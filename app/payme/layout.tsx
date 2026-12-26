import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { PERSON_NAME, SITE_URL } from "@/lib/seo";
import { sfProDisplay, sfProText } from "./fonts";
import "./payme.css";

const PAYME_TITLE = "PayMee — UPI Payment QR Generator";
const PAYME_DESCRIPTION =
  "Generate scannable UPI payment QR codes with a predefined INR amount locally in your browser. Private, minimal, and fast — inspired by the PayMee Android app.";

export const metadata: Metadata = {
  title: {
    absolute: PAYME_TITLE,
  },
  description: PAYME_DESCRIPTION,
  applicationName: "PayMee",
  alternates: {
    canonical: "/payme",
  },
  icons: {
    icon: [
      { url: "/payme/logo-96.png", sizes: "96x96", type: "image/png" },
      { url: "/payme/logo-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/payme/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/payme`,
    title: PAYME_TITLE,
    description: PAYME_DESCRIPTION,
    siteName: "PayMee",
    locale: "en_IN",
    images: [
      {
        url: "/payme/logo-512.png",
        width: 512,
        height: 512,
        alt: `PayMee by ${PERSON_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: PAYME_TITLE,
    description: PAYME_DESCRIPTION,
    images: ["/payme/logo-512.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F5F7" },
    { media: "(prefers-color-scheme: dark)", color: "#090A0C" },
  ],
};

export default function PayMeeLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${sfProDisplay.variable} ${sfProText.variable}`}>
      {children}
    </div>
  );
}
