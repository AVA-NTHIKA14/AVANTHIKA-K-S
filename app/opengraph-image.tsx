import { ImageResponse } from "next/og";
import { CONTENT } from "../content/content";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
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
          padding: "72px",
          background: "linear-gradient(135deg, #000000 0%, #09090b 60%, #0f172a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "22px",
            color: "#a1a1aa",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>{CONTENT.person.name}</span>
          <span>·</span>
          <span>{CONTENT.person.roleBadge}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "960px" }}>
          <div style={{ fontSize: "76px", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            {CONTENT.person.headline}
          </div>
          <div style={{ fontSize: "28px", color: "#d4d4d8", lineHeight: 1.45 }}>
            {CONTENT.person.subHeadline}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "22px", color: "#22d3ee" }}>
          <span>{CONTENT.contact.location}</span>
          <span>{CONTENT.contact.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
