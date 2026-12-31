import { ImageResponse } from "next/og";

export const alt = "Adham Eid — Intelligent Systems Engineer (AI/ML & Robotics)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#090B10",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          fontFamily: "system-ui, sans-serif",
          border: "1px solid rgba(34, 211, 238, 0.25)",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                border: "2px solid rgba(34,211,238,0.5)",
                background: "#0E121A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#22D3EE",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              AE
            </div>
            <div style={{ color: "#94A3B8", fontSize: "20px", letterSpacing: "0.08em" }}>
              PORTFOLIO // INTELLIGENT SYSTEMS
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(16,185,129,0.4)",
              background: "rgba(16,185,129,0.1)",
              color: "#34D399",
              fontSize: "18px",
            }}
          >
            ● Available for Work
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "84px", fontWeight: 700, color: "#F1F5F9", lineHeight: 1.02 }}>
            Adham Eid
          </div>
          <div style={{ fontSize: "38px", color: "#22D3EE", fontWeight: 600 }}>
            Intelligent Systems Engineer
          </div>
          <div style={{ fontSize: "26px", color: "#94A3B8", maxWidth: "820px", lineHeight: 1.35 }}>
            Training AI/ML models, computer vision pipelines, and autonomous robotics systems for real-world deployment.
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            color: "#64748B",
            fontSize: "20px",
          }}
        >
          <div>PyTorch · ROS 2 · Nav2 · TensorRT · Computer Vision</div>
          <div style={{ color: "#CBD5E1" }}>wa.me/201141302245</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
