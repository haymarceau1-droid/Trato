"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LinkButton } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { slugify } from "@/lib/listings/slug";
import { cn } from "@/lib/utils";

export type Kind = "autos" | "motos";

// El mapa está bajo la zona visible y trae ~35 KB de trazados: se carga aparte para no frenar la portada.
const MexicoMap = dynamic(() => import("./mexico-map").then((m) => m.MexicoMap), {
  loading: () => (
    <div className="bg-muted aspect-[8/5] w-full animate-pulse rounded-md" aria-hidden />
  ),
});

/** Marcas y estados con un solo interruptor Autos / Motos para toda la sección. */
export function Explore({
  brands,
  counts,
}: {
  brands: Record<Kind, string[]>;
  counts: Record<string, number>;
}) {
  const [kind, setKind] = useState<Kind>("autos");
  return (
    <section className="container-page py-12 md:py-16" aria-labelledby="explora">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="explora" className="text-3xl md:text-4xl">
          Elige por marca o por estado
        </h2>
        <Toggle
          label="Tipo de vehículo"
          value={kind}
          options={[
            { value: "autos", label: "Autos" },
            { value: "motos", label: "Motos" },
          ]}
          onChange={setKind}
          className="self-start sm:self-auto"
        />
      </div>

      {(["autos", "motos"] as const).map((k) => (
        <div key={k} hidden={k !== kind}>
          <ul
            aria-label={`Marcas de ${k}`}
            className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6"
          >
            {brands[k].map((name, i) => (
              // En móvil bastan las 9 más buscadas; el resto está a un toque.
              <li key={name} className={cn(i >= 9 && "hidden sm:block")}>
                <Link
                  href={`/${k}/${slugify(name)}`}
                  className="border-border bg-card hover:border-foreground flex min-h-24 flex-col items-center justify-center gap-2 rounded-md border p-2 text-center transition-colors sm:p-4"
                >
                  <BrandLogo name={name} className="size-9" />
                  <span className="text-xs font-semibold sm:text-sm">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <LinkButton href={`/${k}`} variant="outline" className="mt-4 w-full sm:w-auto">
            Ver {k === "autos" ? "todos los autos" : "todas las motos"}
          </LinkButton>
        </div>
      ))}

      <div className="mt-12">
        <MexicoMap counts={counts} kind={kind} />
      </div>
    </section>
  );
}
