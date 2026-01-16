import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";

export const alt = siteConfig.name;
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
          background: "#1A1A1A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Patrón sutil de fondo */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(ellipse at center, rgba(201, 162, 39, 0.08) 0%, transparent 70%)",
          }}
        />

        {/* Logo AFWA - off-white */}
        <div
          style={{
            fontSize: 160,
            fontWeight: 700,
            color: "#F8F6F1",
            fontFamily: "serif",
            letterSpacing: "0.1em",
            marginBottom: 20,
          }}
        >
          AFWA
        </div>

        {/* Linea decorativa dorada */}
        <div
          style={{
            width: 140,
            height: 2,
            background: "#C9A227",
            marginBottom: 30,
          }}
        />

        {/* Africa Fashion Week Angola - dorado */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 400,
            color: "#C9A227",
            textAlign: "center",
            marginBottom: 24,
            letterSpacing: "0.05em",
            fontFamily: "serif",
          }}
        >
          Africa Fashion Week Angola
        </div>

        {/* Tema - off-white */}
        <div
          style={{
            fontSize: 20,
            color: "#F8F6F1",
            textAlign: "center",
            letterSpacing: "0.4em",
            fontWeight: 400,
            marginBottom: 30,
            opacity: 0.8,
          }}
        >
          AFROFUTURISMO
        </div>

        {/* Fecha - con 2026 en rojo */}
        <div
          style={{
            fontSize: 16,
            color: "#F8F6F1",
            textAlign: "center",
            letterSpacing: "0.2em",
            display: "flex",
            gap: 8,
          }}
        >
          <span>OUTUBRO</span>
          <span style={{ color: "#E01E37", fontWeight: 600 }}>2026</span>
          <span>|</span>
          <span>LUANDA</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
