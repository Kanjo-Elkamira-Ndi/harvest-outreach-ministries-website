import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image (PNG — most platforms reject SVG). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: "linear-gradient(135deg,#1A0C2D 0%,#2E1450 55%,#4B1D72 100%)",
          color: "white",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 10, background: "#D4AF37" }} />
        <div style={{ fontSize: 28, color: "#D4AF37", marginBottom: 20 }}>{`${site.city}, ${site.country}`}</div>
        <div style={{ fontSize: 76, lineHeight: 1.02, maxWidth: 900, fontFamily: "serif" }}>{site.name}</div>
      </div>
    ),
    size,
  );
}
