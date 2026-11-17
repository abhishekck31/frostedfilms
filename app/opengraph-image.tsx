import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "FrostedFilms — Frosted, Sun Control & Decorative Glass Film in Bengaluru";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #D6EDE6 0%, #F8F9FC 50%, #EAE5F5 100%)",
          color: "#2C2C3E",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 600, color: "#4F9E86" }}>FrostedFilms · Bengaluru</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>
          Frosted, Sun Control & Decorative Glass Film
        </div>
        <div style={{ fontSize: 36, marginTop: 32, color: "#6B6B80" }}>
          From ₹100/sq.ft installed · Free site visit · Since 2018
        </div>
        <div style={{ fontSize: 40, marginTop: 40, fontWeight: 700 }}>Call +91 80883 20993</div>
      </div>
    ),
    size
  );
}
