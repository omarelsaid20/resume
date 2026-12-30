import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

/** The picture shown when a page is shared on LinkedIn, WhatsApp and similar. */
export function shareImage(title: string, footer: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.15 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 34, color: "#a3a3a3" }}>{footer}</div>
      </div>
    ),
    shareImageSize,
  );
}
