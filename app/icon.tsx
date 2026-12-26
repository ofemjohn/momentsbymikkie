import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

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
          borderRadius: "50%",
          background: "#0E0D0C",
        }}
      >
        <span
          style={{
            position: "absolute",
            fontFamily: "Georgia, serif",
            fontSize: 21,
            color: "#B8451F",
            opacity: 0.65,
            lineHeight: 1,
            transform: "translate(2px, 2px)",
          }}
        >
          M
        </span>
        <span
          style={{
            position: "absolute",
            fontFamily: "Georgia, serif",
            fontSize: 21,
            color: "#FAF8F4",
            lineHeight: 1,
          }}
        >
          M
        </span>
      </div>
    ),
    { ...size },
  );
}
