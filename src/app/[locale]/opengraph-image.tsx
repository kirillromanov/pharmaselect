import { ImageResponse } from "next/og";

export const alt = "Pharmaselect, Vienna";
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
          background: "#15364A",
          color: "#F5F8FA",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", width: 84, height: 64, position: "relative" }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                background: "#087F8C",
                position: "absolute",
                left: 0,
                top: 6,
              }}
            />
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                background: "#7FD6DC",
                position: "absolute",
                left: 28,
                top: 6,
              }}
            />
          </div>
          <div
            style={{
              marginLeft: 8,
              fontSize: 28,
              letterSpacing: 6,
              fontWeight: 700,
              color: "#7FD6DC",
            }}
          >
            PHARMASELECT
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1,
              maxWidth: 860,
            }}
          >
            Specialist products for three areas of care
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#7FD6DC" }}>Vienna</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 168, height: 16, borderRadius: 8, background: "#087F8C" }} />
          <div
            style={{ width: 104, height: 16, borderRadius: 8, background: "#7FD6DC", marginLeft: 16 }}
          />
          <div
            style={{ width: 64, height: 16, borderRadius: 8, background: "#E3F2F2", marginLeft: 16 }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
