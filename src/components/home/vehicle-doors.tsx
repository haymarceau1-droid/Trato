import { Fragment } from "react";
import Link from "next/link";
import { MOTO_PRICE_RANGES, PRICE_RANGES } from "@/lib/constants";
import { buildUrl, parseFilters } from "@/lib/listings/filters-url";

const DOORS = [
  {
    type: "auto",
    href: "/autos",
    title: "Autos",
    prices: PRICE_RANGES,
    types: [
      ["sedan", "sedán"],
      ["hatchback", "hatchback"],
      ["suv", "SUV"],
      ["pickup", "pickup"],
      ["van", "van"],
      ["coupe", "coupé"],
      ["convertible", "convertible"],
    ],
  },
  {
    type: "moto",
    href: "/motos",
    title: "Motos",
    prices: MOTO_PRICE_RANGES,
    types: [
      ["scooter", "scooter"],
      ["trabajo", "de trabajo"],
      ["deportiva", "deportivas"],
      ["naked", "naked"],
      ["chopper", "chopper"],
      ["touring", "touring"],
      ["doble_proposito", "doble propósito"],
    ],
  },
] as const;

/** El catálogo escrito como dos frases: cada palabra lleva a su tipo y debajo se entra por presupuesto. */
export function VehicleDoors() {
  return (
    <section
      className="container-page space-y-14 py-16 md:space-y-24 md:py-28"
      aria-label="Catálogo"
    >
      {DOORS.map((d) => {
        const base = parseFilters(d.type);
        return (
          <div key={d.type}>
            <p className="font-display text-[clamp(1.7rem,4.7vw,4.1rem)] leading-[1.22] md:leading-[1.08]">
              <Link href={d.href} className="text-primary hover:text-foreground transition-colors">
                {d.title}
              </Link>{" "}
              {d.types.map(([value, label], i) => (
                <Fragment key={value}>
                  <Link
                    href={buildUrl({ ...base, body: value })}
                    className="hover:text-primary decoration-primary decoration-[0.06em] underline-offset-[0.12em] transition-colors hover:underline"
                  >
                    {label}
                  </Link>
                  {i === d.types.length - 1 ? "." : i === d.types.length - 2 ? " o " : ", "}
                </Fragment>
              ))}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-7 md:mt-8 md:text-lg">
              {d.prices.map((r) => (
                <li key={r.label}>
                  <Link
                    href={buildUrl({
                      ...base,
                      priceMin: "min" in r ? r.min : undefined,
                      priceMax: "max" in r ? r.max : undefined,
                    })}
                    className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    <span className="sr-only">{d.title}: </span>
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
