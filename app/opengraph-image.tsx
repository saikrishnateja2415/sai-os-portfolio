import { ImageResponse } from "next/og";

export const alt =
  "Sai Krishna Teja Nerusu — AI and Full-Stack Developer";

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
          position: "relative",
          overflow: "hidden",
          color: "#f8fafc",
          background:
            "linear-gradient(135deg, #020817 0%, #07142e 55%, #11133c 100%)",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        {/* Background glow */}

        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-100px",
            width: "600px",
            height: "600px",
            display: "flex",
            borderRadius: "50%",
            background: "rgba(37, 99, 235, 0.22)",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: "-240px",
            left: "-130px",
            width: "520px",
            height: "520px",
            display: "flex",
            borderRadius: "50%",
            background: "rgba(124, 58, 237, 0.14)",
          }}
        />

        {/* Main content */}

        <div
          style={{
            width: "100%",
            padding: "72px 84px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Logo */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
            }}
          >
            <div
              style={{
                width: "62px",
                height: "62px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "30px",
                fontWeight: 800,
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg, #2563eb, #8b5cf6)",
                border: "2px solid rgba(255, 255, 255, 0.3)",
              }}
            >
              S
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "28px",
                fontWeight: 800,
                letterSpacing: "4px",
              }}
            >
              SAI.OS
            </div>
          </div>

          {/* Heading */}

          <div
            style={{
              maxWidth: "950px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                marginBottom: "18px",
                color: "#7ea0ff",
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "4px",
                textTransform: "uppercase",
              }}
            >
              Portfolio 2026
            </div>

            <div
              style={{
                display: "flex",
                color: "#ffffff",
                fontSize: "76px",
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: "-4px",
              }}
            >
              Sai Krishna Teja Nerusu
            </div>

            <div
              style={{
                display: "flex",
                marginTop: "22px",
                color: "#7295ff",
                fontSize: "38px",
                fontWeight: 600,
              }}
            >
              AI &amp; Full-Stack Developer
            </div>

            <div
              style={{
                display: "flex",
                marginTop: "20px",
                color: "#b6c1d6",
                fontSize: "23px",
                lineHeight: 1.5,
              }}
            >
              Building practical, user-focused software with artificial
              intelligence and modern full-stack technologies.
            </div>
          </div>

          {/* Footer */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#94a3b8",
              fontSize: "20px",
            }}
          >
            <div style={{ display: "flex" }}>
              Glasgow, United Kingdom
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  display: "flex",
                  borderRadius: "50%",
                  background: "#72ff83",
                }}
              />

              Available for opportunities
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}