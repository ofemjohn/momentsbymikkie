import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0E0D0C",
        }}
      >
        <span
          style={{
            position: "absolute",
            fontFamily: "Georgia, serif",
            fontSize: 108,
            color: "#D46A85",
            opacity: 0.65,
            lineHeight: 1,
            transform: "translate(10px, 16px)",
          }}
        >
          M
        </span>
        <span
          style={{
            position: "absolute",
            fontFamily: "Georgia, serif",
            fontSize: 108,
            color: "#FAF8F4",
            lineHeight: 1,
            transform: "translateY(6px)",
          }}
        >
          M
        </span>
      </div>
    ),
    { ...size },
  );
}
