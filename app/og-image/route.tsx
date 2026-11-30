import { ImageResponse } from "next/og";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#f8fafc",
          background:
            "linear-gradient(125deg, #050711 0%, #101735 68%, #26336f 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 52,
              height: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 16,
              background: "#df1b25",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            DH
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 2 }}>
            DESIGN HUB
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              color: "#f87171",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 4,
            }}
          >
            Websites | Branding | Digital
          </div>
          <div
            style={{
              maxWidth: 990,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            Digital experiences, built to move business forward.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: 22,
            color: "#cbd5e1",
            fontSize: 20,
          }}
        >
          <span>Design Hub</span>
          <span>designhubone.in</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
