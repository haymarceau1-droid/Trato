"use client";

import { usePathname } from "next/navigation";
import { ShieldCheck } from "@/components/ui/icons";

/** Aviso fino sobre el menú, solo en la portada: recordatorio anti-estafas (una sola línea). */
export function TopNotice() {
  if (usePathname() !== "/") return null;
  return (
    <p className="bg-foreground text-background flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium whitespace-nowrap sm:text-[13px]">
      <ShieldCheck weight="fill" className="size-4 shrink-0" aria-hidden />
      <span className="truncate">
        <span className="sm:hidden">Nunca pagues antes de ver el vehículo.</span>
        <span className="hidden sm:inline lg:hidden">
          Nunca pagues antes de ver el vehículo. Pide la identificación del vendedor.
        </span>
        <span className="hidden lg:inline">
          Nunca pagues antes de ver e inspeccionar el vehículo y pide la identificación del
          vendedor.{" "}
          <span className="opacity-75">Un mundo honesto se construye siendo honestos.</span>
        </span>
      </span>
    </p>
  );
}
