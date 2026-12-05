import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Nexora Digital — Ideas into Digital Experiences";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const icon = await readFile(path.join(process.cwd(), "public/images/nexora-icon.png"));
  const src = `data:image/png;base64,${icon.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0A0A0C", color: "#ECEEF1" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={140} height={80} alt="" />
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 8 }}>NEXORA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, fontWeight: 800, lineHeight: 1.04, letterSpacing: -3, maxWidth: 940 }}>We create digital experiences beyond expectation.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#9A9FA8" }}>Ideas into Digital Experiences.</div>
        </div>
      </div>
    ),
    size,
  );
}
