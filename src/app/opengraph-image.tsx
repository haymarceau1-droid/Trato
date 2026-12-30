import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";
import { logoDataUri, WORDMARK } from "@/lib/logo-art";

export const alt = `${brand.name} — ${brand.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Lo que se ve al compartir el sitio por WhatsApp o Facebook. */
export default function OpengraphImage() {
  const width = 960;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brand.colors.dark.background,
      }}
    >
      {}
      <img
        alt=""
        src={logoDataUri("wordmark", { ink: "#ffffff", wheel: brand.colors.light.primary })}
        width={width}
        height={Math.round((width * WORDMARK.height) / WORDMARK.width)}
      />
    </div>,
    size,
  );
}
