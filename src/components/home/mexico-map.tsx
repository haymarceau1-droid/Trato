"use client";

import Link from "next/link";
import { useState } from "react";
import { MAP_PATHS, MAP_VIEWBOX } from "@/lib/mexico-map";
import { MX_STATES, stateName } from "@/lib/constants";
import { STATE_BLURBS } from "@/lib/state-blurbs";
import { cn } from "@/lib/utils";
import { StateShape } from "@/components/ui/state-shape";
import { LinkButton } from "@/components/ui/button";
import { Field, Select } from "@/components/ui/field";
import type { Kind } from "./explore";

/**
 * Mapa de México con los 32 estados clicables. Los estados con anuncios se tiñen de rojo;
 * al pasar o enfocar uno se muestra su nombre y cuántos anuncios hay.
 */
export function MexicoMap({ counts, kind }: { counts: Record<string, number>; kind: Kind }) {
  const [hover, setHover] = useState<string | null>(null);
  // En pantalla táctil el primer toque solo elige el estado (muestra su ficha); el segundo, o el enlace de la ficha, abre la lista.
  const [picked, setPicked] = useState<string | null>(null);
  const active = hover ?? picked;
  const setActive = setHover;
  const max = Math.max(1, ...Object.values(counts));
  const shade = (slug: string) => {
    const n = counts[slug] ?? 0;
    if (!n) return "fill-border";
    const r = n / max;
    return r > 0.66 ? "fill-primary" : r > 0.33 ? "fill-primary/70" : "fill-primary/40";
  };
  const activeCount = active ? (counts[active] ?? 0) : 0;

  return (
    <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] lg:items-center">
      <div>
        <svg
          viewBox={MAP_VIEWBOX}
          role="group"
          aria-label="Mapa de México: elige un estado"
          className="w-full"
          onMouseLeave={() => setActive(null)}
        >
          {MX_STATES.map((s) => (
            <Link
              key={s.slug}
              href={`/${kind}/${s.slug}`}
              aria-label={`${s.name}${counts[s.slug] ? `, ${counts[s.slug]} anuncios` : ""}`}
              onMouseEnter={() => setActive(s.slug)}
              onFocus={() => setActive(s.slug)}
              onBlur={() => setActive(null)}
              onClick={(e) => {
                if (window.matchMedia("(hover: none)").matches && picked !== s.slug) {
                  e.preventDefault();
                  setPicked(s.slug);
                }
              }}
            >
              <path
                d={MAP_PATHS[s.slug]}
                fillRule="evenodd"
                className={cn(
                  "stroke-background cursor-pointer transition-colors",
                  active === s.slug ? "fill-foreground" : shade(s.slug),
                )}
                strokeWidth={1.2}
                strokeLinejoin="round"
              />
            </Link>
          ))}
        </svg>
      </div>

      <div className="space-y-4">
        <Field label="Elige tu estado">
          <Select value={picked ?? ""} onChange={(e) => setPicked(e.target.value || null)}>
            <option value="">Todo México</option>
            {MX_STATES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </Select>
        </Field>

        {/* Alto mínimo fijo: al recorrer el mapa la ficha cambia sin mover la página. */}
        <div
          className="border-border bg-card flex min-h-52 flex-col justify-between gap-4 rounded-md border p-5"
          aria-live="polite"
        >
          {active ? (
            <div className="flex items-start gap-4">
              <StateShape slug={active} className="size-14 shrink-0" />
              <div>
                <p className="font-display text-2xl leading-tight">{stateName(active)}</p>
                <p className="text-muted-foreground mt-1 text-sm">{STATE_BLURBS[active]}</p>
                <p className="mt-2 text-sm font-semibold">
                  {activeCount
                    ? `${activeCount} ${activeCount === 1 ? "anuncio activo" : "anuncios activos"}`
                    : "Sé el primero en publicar aquí"}
                </p>
              </div>
            </div>
          ) : (
            <div>
              <p className="font-display text-2xl leading-tight">Busca cerca de ti</p>
              <p className="text-muted-foreground mt-1 text-sm">
                Toca un estado en el mapa o elígelo en la lista. Entre más cerca esté el vehículo,
                más fácil es ir a verlo antes de pagar.
              </p>
            </div>
          )}
          <LinkButton href={active ? `/${kind}/${active}` : `/${kind}`} className="w-full">
            Ver {kind} en {active ? stateName(active) : "todo México"}
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
