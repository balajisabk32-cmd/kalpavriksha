import { ImageResponse } from "next/og";

export const alt = "Kalpavriksha: free Samacheer Kalvi lessons for Classes 4 to 12, in Tamil and English";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when the site is shared on WhatsApp and elsewhere. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#fbfaf7", color: "#18122b" }}>
        <div style={{ fontSize: 40, color: "#7c3aed", fontWeight: 700 }}>Kalpavriksha</div>
        <div style={{ fontSize: 72, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>Every chapter, explained.</div>
        <div style={{ fontSize: 36, marginTop: 28, color: "#4b4560" }}>Free Samacheer Kalvi lessons · Class 4–12 · Tamil and English</div>
      </div>
    ),
    size,
  );
}
