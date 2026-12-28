import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#1B1410",
          padding: "40px",
          color: "#F5EFE6",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#241B15",
            border: "2px solid #C5A059",
            padding: "48px 56px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(197, 160, 89, 0.35)",
              paddingBottom: "22px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid #C5A059",
                  color: "#F5EFE6",
                  fontSize: "28px",
                  fontWeight: 700,
                }}
              >
                A
              </div>
              <div
                style={{
                  fontSize: "26px",
                  color: "#C5A059",
                  letterSpacing: "1px",
                }}
              >
                {siteConfig.businessName}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "18px",
                fontFamily: "sans-serif",
                color: "#F5EFE6",
              }}
            >
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  backgroundColor: "#D9534F",
                }}
              />
              24/7 Dispatch
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: "62px",
                fontWeight: 700,
                lineHeight: 1.08,
                color: "#F5EFE6",
              }}
            >
              Calm, dignified care when every hour matters.
            </div>
            <div
              style={{
                fontSize: "25px",
                fontFamily: "sans-serif",
                color: "#C2B6A6",
                lineHeight: 1.4,
              }}
            >
              Undertaking · 24/7 Medical Ambulance · Hearse & Repatriation ·
              Multi-Day Funeral Coordination
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(245, 239, 230, 0.16)",
              paddingTop: "20px",
              fontFamily: "sans-serif",
              fontSize: "20px",
              color: "#C5A059",
            }}
          >
            <div>{siteConfig.cityState}</div>
            <div style={{ color: "#F5EFE6" }}>
              Quotes & confirmations strictly via WhatsApp
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
