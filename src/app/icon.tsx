import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// TEMPORARY favicon. Replace with an icon made from the client's logo (app/icon.png).
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#202124",
          color: "#f7f5f0",
          fontSize: 40,
          fontWeight: 800,
        }}
      >
        M<span style={{ color: "#c83b2b" }}>.</span>
      </div>
    ),
    size,
  );
}
