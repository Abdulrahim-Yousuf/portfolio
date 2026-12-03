import { ImageResponse } from "next/og";
import { site } from "@/content";

export const alt = `${site.name} — I build software products, then I try to break them`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0a0a0a", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "70px 72px 0", flex: 1 }}>
          <div style={{ color: "#a3a6aa", fontSize: 34 }}>{site.name}</div>
          <div style={{ color: "#f2f2f0", fontSize: 68, fontWeight: 700, lineHeight: 1.15, marginTop: 24, letterSpacing: -1.5 }}>
            I build software products, then I try to break them.
          </div>
          <div style={{ color: "#a3a6aa", fontSize: 30, marginTop: 28 }}>{`${site.role} · Full-stack developer · ${site.location}`}</div>
        </div>
        <div style={{ display: "flex", height: 150, background: "#b8f5d0", alignItems: "center", padding: "0 72px", color: "#0a0a0a", fontSize: 28, fontFamily: "monospace" }}>
          <svg width="30" height="30" viewBox="0 0 24 24" style={{ marginRight: 16 }}>
            <path d="M4 12.5l5 5L20 6.5" stroke="#0a0a0a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          5 passed · 0 failed · Playwright · Postman · Node.js
        </div>
      </div>
    ),
    size,
  );
}
