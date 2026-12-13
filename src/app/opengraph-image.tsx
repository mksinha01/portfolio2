import { ImageResponse } from "next/og";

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
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F6",
          backgroundImage:
            "linear-gradient(to bottom, transparent 47px, rgba(20,20,20,0.08) 47px, rgba(20,20,20,0.08) 48px)",
          backgroundSize: "100% 48px",
          padding: "56px 68px",
          fontFamily: "sans-serif",
          color: "#141414",
        }}
      >
        {/* Top Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#F6C846",
              border: "3px solid #141414",
              borderRadius: "12px",
              padding: "10px 22px",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            MANOJ KUMAR SINHA
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#B5E5CF",
              border: "3px solid #141414",
              borderRadius: "999px",
              padding: "10px 22px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            GEN AI &amp; AGENTIC AI DEVELOPER
          </div>
        </div>

        {/* Main Statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "60px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            I build Generative AI agents, RAG pipelines &amp; vision systems.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#52525B",
              fontWeight: 600,
            }}
          >
            B.Tech CSE (Data Science), CSVTU Bhilai (CGPA: 8.1/10) · IIT Ropar Summership 2026
          </div>
        </div>

        {/* Bottom Badges */}
        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          {["LangChain & LlamaIndex", "Voice Agents (LiveKit/Pipecat)", "YOLOv8 + ArcFace", "n8n + FastAPI"].map(
            (item) => (
              <div
                key={item}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "2.5px solid #141414",
                  borderRadius: "10px",
                  padding: "10px 18px",
                  fontSize: "19px",
                  fontWeight: 700,
                }}
              >
                {item}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}

