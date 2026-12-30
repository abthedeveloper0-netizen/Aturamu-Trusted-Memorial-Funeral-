import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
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
          background: "#1B1410",
          border: "4px solid #C5A059",
          borderRadius: "10px",
          color: "#F5EFE6",
          fontFamily: "Georgia, serif",
          fontSize: 34,
          fontWeight: 700,
        }}
      >
        A
      </div>
    ),
    {
      ...size,
    }
  );
}
