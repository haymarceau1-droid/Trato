import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { BodyIcon } from "@/components/ui/body-icon";
import { buttonClass } from "@/components/ui/button";
import { BODY_TYPES, MOTO_PRICE_RANGES, MOTO_TYPES, PRICE_RANGES } from "@/lib/constants";
import { buildUrl, parseFilters } from "@/lib/listings/filters-url";

const DOORS = [
  { type: "auto", href: "/autos", title: "Autos", types: BODY_TYPES, prices: PRICE_RANGES },
  { type: "moto", href: "/motos", title: "Motos", types: MOTO_TYPES, prices: MOTO_PRICE_RANGES },
] as const;

const tile =
  "border-border hover:border-foreground active:bg-muted flex h-full min-h-20 flex-col items-center justify-center gap-1.5 rounded-sm border px-1 py-2.5 text-center text-xs leading-tight font-semibold transition-colors sm:min-h-24 sm:text-sm";

/** Dos paneles gemelos, autos y motos: se entra por tipo o por presupuesto con un solo toque. */
export function VehicleDoors({ counts }: { counts: { auto: number; moto: number } }) {
  return (
    <section className="container-page pb-12 md:pb-16" aria-label="Autos y motos">
      <div className="grid gap-4 lg:grid-cols-2">
        {DOORS.map((d) => {
          const base = parseFilters(d.type);
          const n = counts[d.type];
          return (
            <article key={d.type} className="border-border bg-card rounded-md border p-4 sm:p-7">
              <div className="mb-5 flex items-baseline justify-between gap-4">
                <h2 className="text-3xl leading-none md:text-4xl">
                  <Link href={d.href} className="hover:underline">
                    {d.title}
                  </Link>
                </h2>
                {n > 0 && (
                  <p className="text-muted-foreground text-sm">
                    <span className="text-foreground font-semibold">
                      {n.toLocaleString("es-MX")}
                    </span>{" "}
                    en venta
                  </p>
                )}
              </div>

              <ul
                aria-label={`Tipos de ${d.title.toLowerCase()}`}
                className="grid grid-cols-4 gap-2 max-[359px]:grid-cols-2"
              >
                {d.types.map((t) => (
                  <li key={t.value}>
                    <Link href={buildUrl({ ...base, body: t.value })} className={tile}>
                      <BodyIcon value={t.value} className="h-7 w-10 sm:h-9 sm:w-12" />
                      {t.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={d.href} className={tile}>
                    <span className="grid h-7 place-items-center sm:h-9">
                      <ArrowUpRight className="text-primary size-6" aria-hidden />
                    </span>
                    Ver {d.type === "auto" ? "todos" : "todas"}
                    <span className="sr-only">
                      {d.type === "auto" ? " los autos" : " las motos"}
                    </span>
                  </Link>
                </li>
              </ul>

              <h3 className="mt-6 mb-2 font-sans! text-sm font-semibold">Por presupuesto</h3>
              <ul className="grid grid-cols-2 gap-2">
                {d.prices.map((r) => (
                  <li key={r.label}>
                    <Link
                      href={buildUrl({
                        ...base,
                        priceMin: "min" in r ? r.min : undefined,
                        priceMax: "max" in r ? r.max : undefined,
                      })}
                      className={buttonClass(
                        { variant: "outline" },
                        "w-full px-1 text-[13px] whitespace-nowrap max-[359px]:text-[11px] sm:text-sm",
                      )}
                    >
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
