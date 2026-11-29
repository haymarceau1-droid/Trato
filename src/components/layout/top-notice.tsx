"use client";

import { usePathname } from "next/navigation";
import { ShieldCheck } from "@/components/ui/icons";

/** Aviso fino sobre el menú, solo en la portada: recordatorio anti-estafas. */
export function TopNotice() {
  if (usePathname() !== "/") return null;
  return (
    <p className="bg-foreground text-background flex items-start justify-center gap-2 px-4 py-2 text-center text-xs leading-snug font-medium sm:items-center sm:text-[13px]">
      <ShieldCheck weight="fill" className="mt-px size-4 shrink-0 sm:mt-0" aria-hidden />
      <span>
        <span className="sm:hidden">
          Nunca pagues antes de ver y revisar el vehículo. Pide la identificación oficial del
          vendedor.
        </span>
        <span className="hidden sm:inline">
          Nunca pagues nada antes de ver el vehículo. Inspecciónalo antes de cualquier pago y, de
          preferencia, pide la identificación oficial del vendedor antes de comprometerte.
        </span>
        <span className="mt-0.5 block font-semibold opacity-80">
          Un mundo honesto se construye siendo honestos.
        </span>
      </span>
    </p>
  );
}
