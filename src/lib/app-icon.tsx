import { ImageResponse } from "next/og";
import { brand } from "@/config/brand";
import { logoDataUri, MARK } from "@/lib/logo-art";

/** Ícono cuadrado de la app: la rueda roja sobre negro. `radius` 0 cuando el sistema ya recorta las esquinas. */
export function appIcon(size: number, { radius = 0, scale = 0.62 } = {}) {
  const width = Math.round(size * scale);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: brand.colors.dark.background,
        borderRadius: radius,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={logoDataUri("mark", { ink: "#ffffff", wheel: brand.colors.light.primary })}
        width={width}
        height={Math.round((width * MARK.height) / MARK.width)}
      />
    </div>,
    { width: size, height: size },
  );
}
