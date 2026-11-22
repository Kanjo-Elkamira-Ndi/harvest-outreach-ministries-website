import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { brand, site } from "@/content/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image (PNG — most platforms reject SVG). */
export default async function OpengraphImage() {
  const emblem = await readFile(join(process.cwd(), "public", brand.emblem));
  const emblemSrc = `data:image/png;base64,${emblem.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 90px",
          background: "radial-gradient(circle at 25% 45%, #4B1D72 0%, #22103A 55%, #1A0C2D 100%)",
          color: "white",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 10, background: "#D4AF37" }} />
        <img src={emblemSrc} width={360} height={360} alt="" />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 620 }}>
          <div style={{ fontSize: 66, lineHeight: 1.05, fontFamily: "serif" }}>{site.name}</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#D4AF37" }}>{`${site.city}, ${site.country}`}</div>
        </div>
      </div>
    ),
    size,
  );
}
