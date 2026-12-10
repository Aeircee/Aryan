import { ImageResponse } from "next/og";

export const alt =
  "Aryan Chaudhary — Designer, Developer & Co-Founder & CTO of Meilysian";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "#050505",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.55)",
          }}
        >
          Portfolio · Aryan Chaudhary
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
            }}
          >
            Aryan Chaudhary
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 400,
              lineHeight: 1.35,
              color: "rgba(255, 255, 255, 0.78)",
              maxWidth: 940,
            }}
          >
            Designer & Developer · Co-Founder & CTO of Meilysian (GoodLife) ·
            Founder of Doctor Codiey
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: 28,
            fontSize: 22,
            color: "rgba(255, 255, 255, 0.6)",
          }}
        >
          <span>5+ Years · Next.js · TypeScript · 3D Web · Apps</span>
          <span>aryan-chaudhary-design.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
