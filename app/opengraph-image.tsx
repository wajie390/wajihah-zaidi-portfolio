import { ImageResponse } from "next/og";

export const alt = "Wajihah Zaidi portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#e8e7e2",
          color: "#111111",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              background: "#111111",
              color: "#f5f4f0",
              fontSize: 32,
              padding: "14px 20px",
            }}
          >
            WZ
          </div>
          <div style={{ display: "flex", fontSize: 24 }}>WAJIHAH ZAIDI · MALAYSIA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1 }}>
          <div style={{ display: "flex" }}>I BUILD THINGS THAT</div>
          <div style={{ display: "flex" }}>THINK, MOVE & WORK.</div>
        </div>
      </div>
    ),
    size,
  );
}
