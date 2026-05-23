import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = business.name;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0A0A0A", // Cinder deep soot background
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "80px",
          color: "#F5F5F0", // Bone white text
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Accent Bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "16px",
            background: "#FF5A1F", // Ember Orange accent
          }}
        />

        {/* Brand Logo / Name */}
        <div
          style={{
            fontSize: 40,
            fontWeight: "300",
            letterSpacing: "0.15em",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "18px",
              height: "18px",
              backgroundColor: "#FF5A1F",
              marginRight: "16px",
            }}
          />
          CINDER
        </div>

        {/* Content Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "900px",
            marginTop: "auto",
            marginBottom: "auto",
          }}
        >
          <div
            style={{
              fontSize: 56,
              fontWeight: "normal",
              lineHeight: 1.25,
              marginBottom: "24px",
              color: "#F5F5F0",
            }}
          >
            {business.tagline}
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#9E9E96", // Ash grey
              fontFamily: "sans-serif",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span>{business.email}</span>
            <span style={{ margin: "0 12px" }}>•</span>
            <span>Boutique Culinary Hearth</span>
          </div>
        </div>

        {/* Dynamic Graphic Accent */}
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "80px",
            width: "48px",
            height: "48px",
            border: "6px solid #B38E5D", // Bronze accent
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
