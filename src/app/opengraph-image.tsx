import { ImageResponse } from "next/og";

export const alt =
  "Chris Wong Lihong — Business & Data Analyst portfolio preview";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const CAPABILITIES = [
  "BI Dashboards",
  "Data Pipelines",
  "Automated Workflows",
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0e0e11",
          backgroundImage:
            "radial-gradient(circle at 88% 18%, rgba(16, 185, 129, 0.16), transparent 46%), radial-gradient(circle at 12% 90%, rgba(16, 185, 129, 0.08), transparent 42%)",
          color: "#f5f5f3",
          padding: "56px 68px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "18px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#a1a1aa",
            }}
          >
            <span>PORTFOLIO</span>
            <span style={{ color: "#34d399" }}>/</span>
            <span>2026</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 16px",
              borderRadius: "9999px",
              border: "1px solid rgba(52, 211, 153, 0.28)",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              fontSize: "16px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#6ee7b7",
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "9999px",
                backgroundColor: "#34d399",
              }}
            />
            <span>Malaysia / APAC</span>
          </div>
        </div>

        {/* Main headline block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#f5f5f3",
            }}
          >
            Chris Wong Lihong
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "30px",
              fontWeight: 600,
              color: "#34d399",
              letterSpacing: "-0.01em",
            }}
          >
            Business &amp; Data Analyst
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#b4b4bd",
              maxWidth: "920px",
            }}
          >
            Turning messy operational data into BI dashboards, automated
            workflows, and clear business decisions — across five languages.
          </div>
        </div>

        {/* Footer metadata bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            {CAPABILITIES.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  fontSize: "17px",
                  color: "#e4e4e7",
                }}
              >
                {item}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "18px",
              color: "#a1a1aa",
              letterSpacing: "0.02em",
            }}
          >
            EN · ZH · MS · JA · TH
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
