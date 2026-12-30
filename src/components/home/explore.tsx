"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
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
    <section className="container-page pb-16 md:pb-28" aria-labelledby="explora">
      <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">
        <h2 id="explora" className="title-lg">
          Por marca
        </h2>
        <Toggle
          label="Tipo de vehículo"
          value={kind}
          options={[
            { value: "autos", label: "Autos" },
            { value: "motos", label: "Motos" },
          ]}
          onChange={setKind}
          className="shrink-0"
        />
      </div>

      {(["autos", "motos"] as const).map((k) => (
        <div key={k} hidden={k !== kind}>
          <ul
            aria-label={`Marcas de ${k}`}
            className="-mx-2 grid grid-cols-3 gap-y-2 sm:grid-cols-4 lg:grid-cols-6"
          >
            {brands[k].map((name, i) => (
              // En móvil bastan las 9 más buscadas; el resto está a un toque.
              <li key={name} className={cn(i >= 9 && "hidden sm:block")}>
                <Link
                  href={`/${k}/${slugify(name)}`}
                  className="hover:bg-muted flex min-h-28 flex-col items-center justify-center gap-3 rounded-sm p-2 text-center transition-colors md:min-h-36"
                >
                  <BrandLogo name={name} className="size-12 md:size-16" />
                  <span className="text-xs font-semibold sm:text-sm">{name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={`/${k}`}
            className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            Ver {k === "autos" ? "todos los autos" : "todas las motos"}
          </Link>
        </div>
      ))}

      <div className="mt-16 md:mt-24">
        <MexicoMap counts={counts} kind={kind} />
      </div>
    </section>
  );
}
