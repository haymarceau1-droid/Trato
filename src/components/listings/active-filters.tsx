import Link from "next/link";
import { X } from "@/components/ui/icons";
import {
  BODY_TYPES,
  FUELS,
  MOTO_TYPES,
  TRANSMISSIONS,
  labelOf,
  stateName,
  vehiclePath,
} from "@/lib/constants";
import { formatMXN, formatKm } from "@/lib/format";
import { buildUrl, type Filters } from "@/lib/listings/filters-url";
import type { CatalogBrand } from "@/types";

const titleCase = (s: string) => s.replace(/-/g, " ").replace(/\b\p{L}/gu, (m) => m.toUpperCase());

/** Filtros aplicados como etiquetas que se quitan con un toque. */
export function ActiveFilters({
  filters: f,
  brands,
}: {
  filters: Filters;
  brands: CatalogBrand[];
}) {
  const brand = brands.find((b) => b.slug === f.brand);
  const chips: { label: string; without: Partial<Filters> }[] = [];
  if (f.q) chips.push({ label: `“${f.q}”`, without: { q: undefined } });
  if (f.brand)
    chips.push({
      label: brand?.name ?? titleCase(f.brand),
      without: { brand: undefined, model: undefined },
    });
  if (f.model)
    chips.push({
      label: brand?.models.find((m) => m.slug === f.model)?.name ?? titleCase(f.model),
      without: { model: undefined },
    });
  if (f.state)
    chips.push({ label: stateName(f.state), without: { state: undefined, city: undefined } });
  if (f.city) chips.push({ label: titleCase(f.city), without: { city: undefined } });
  if (f.body)
    chips.push({
      label: labelOf(f.type === "auto" ? BODY_TYPES : MOTO_TYPES, f.body),
      without: { body: undefined },
    });
  if (f.yearMin || f.yearMax)
    chips.push({
      label: `Año ${f.yearMin ?? "…"}–${f.yearMax ?? "…"}`,
      without: { yearMin: undefined, yearMax: undefined },
    });
  if (f.priceMin || f.priceMax)
    chips.push({
      label:
        f.priceMin && f.priceMax
          ? `${formatMXN(f.priceMin)} – ${formatMXN(f.priceMax)}`
          : f.priceMax
            ? `Hasta ${formatMXN(f.priceMax)}`
            : `Desde ${formatMXN(f.priceMin!)}`,
      without: { priceMin: undefined, priceMax: undefined },
    });
  if (f.kmMax) chips.push({ label: `Hasta ${formatKm(f.kmMax)}`, without: { kmMax: undefined } });
  if (f.ccMin || f.ccMax)
    chips.push({
      label: `${f.ccMin ?? 0}–${f.ccMax ?? "…"} cc`,
      without: { ccMin: undefined, ccMax: undefined },
    });
  if (f.transmission)
    chips.push({
      label: labelOf(TRANSMISSIONS, f.transmission),
      without: { transmission: undefined },
    });
  if (f.fuel) chips.push({ label: labelOf(FUELS, f.fuel), without: { fuel: undefined } });
  if (!chips.length) return null;

  return (
    <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
      <ul aria-label="Filtros aplicados" className="flex gap-2 md:flex-wrap">
        {chips.map((c) => (
          <li key={c.label} className="shrink-0">
            <Link
              href={buildUrl({ ...f, ...c.without, page: 1 })}
              aria-label={`Quitar filtro ${c.label}`}
              className="bg-muted hover:border-foreground inline-flex min-h-11 items-center gap-2 rounded-sm border border-transparent px-3 text-sm font-semibold whitespace-nowrap transition-colors"
            >
              {c.label}
              <X className="text-muted-foreground size-4" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      {chips.length > 1 && (
        <Link
          href={`/${vehiclePath(f.type)}`}
          className="text-muted-foreground hover:text-foreground inline-flex min-h-11 shrink-0 items-center px-2 text-sm font-semibold underline underline-offset-4"
        >
          Quitar todo
        </Link>
      )}
    </div>
  );
}
