import { ImageResponse } from "next/og";

export const alt = "MAA Digital Print & Sign: printing and signage in Balanagar, Hyderabad";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Typographic share card. Replace with a real job photo + logo once supplied.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f5f0",
          color: "#202124",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>
            MAA<span style={{ color: "#c83b2b" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>Printing & signage,</div>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3 }}>
            made in Balanagar<span style={{ color: "#c83b2b" }}>.</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 28, color: "#686868" }}>
            Flex · UV · LED signage · Laser & router cutting · Foam & flute boards
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 3, textTransform: "uppercase", color: "#202124" }}>
          Opposite Ashoka One Mall · Hyderabad
        </div>
      </div>
    ),
    size,
  );
}
