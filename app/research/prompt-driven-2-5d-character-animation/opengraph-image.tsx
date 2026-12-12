import { ImageResponse } from "next/og";
import { PAPER } from "@/lib/research";

export const alt = `${PAPER.shortTitle} — ${PAPER.author}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function ResearchOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          background: "#050505",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.58)",
          }}
        >
          <span>Research Preprint · {PAPER.publishedDateDisplay}</span>
          <span>figshare</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {PAPER.shortTitle}
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 400,
              lineHeight: 1.35,
              color: "rgba(255, 255, 255, 0.72)",
            }}
          >
            {PAPER.subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: 26,
            fontSize: 20,
            color: "rgba(255, 255, 255, 0.68)",
          }}
        >
          <span>
            {PAPER.author} · {PAPER.affiliation}
          </span>
          <span>DOI: {PAPER.doi}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
