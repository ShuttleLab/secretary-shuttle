import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Secretary — Talk to it, and the reminder arrives (Android)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #eef2ff 0%, #e0e7ff 50%, #c7d2fe 100%)",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 160, marginBottom: 24 }}>⏰</div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            color: "#1e1b4b",
            letterSpacing: "-0.02em",
            marginBottom: 16,
          }}
        >
          Secretary
        </div>
        <div
          style={{
            fontSize: 40,
            color: "#3730a3",
            maxWidth: 900,
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          Talk to it, and the reminder arrives
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 28,
            color: "#3730a3",
            opacity: 0.7,
          }}
        >
          secretary.shuttlelab.org
        </div>
      </div>
    ),
    { ...size },
  );
}
