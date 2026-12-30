import type { Listing } from "@/types";
import {
  BODY_TYPES,
  FUELS,
  INVOICE_TYPES,
  MOTO_TYPES,
  TRACTIONS,
  TRANSMISSIONS,
  labelOf,
  stateName,
} from "@/lib/constants";
import { formatKm } from "@/lib/format";

type Row = [label: string, value: string | null];

/** Los cuatro datos que todo comprador mira primero, justo debajo de las fotos. */
export function KeyFacts({ l }: { l: Listing }) {
  const facts: Row[] = [
    ["Año", String(l.year)],
    ["Kilometraje", formatKm(l.mileage_km)],
    ["Transmisión", labelOf(TRANSMISSIONS, l.transmission)],
    ["Combustible", labelOf(FUELS, l.fuel)],
  ];
  return (
    <dl
      aria-label="Datos clave"
      className="border-border grid grid-cols-2 gap-x-6 gap-y-5 border-y py-6 sm:grid-cols-4"
    >
      {facts.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-muted-foreground text-sm">{k}</dt>
          <dd className="font-display mt-1 text-2xl leading-none whitespace-nowrap max-[359px]:text-xl xl:text-3xl">
            {v || "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** El resto de la ficha: etiqueta a la izquierda, dato a la derecha. */
export function SpecGrid({ l }: { l: Listing }) {
  const rows: Row[] = [
    ...(l.vehicle_type === "auto"
      ? ([
          ["Carrocería", labelOf(BODY_TYPES, l.body_type)],
          ["Puertas", l.doors ? String(l.doors) : null],
          ["Motor", l.engine_liters ? `${l.engine_liters} L` : null],
          ["Tracción", l.traction ? labelOf(TRACTIONS, l.traction) : null],
        ] as Row[])
      : ([
          ["Tipo", labelOf(MOTO_TYPES, l.moto_type)],
          ["Cilindrada", l.engine_cc ? `${l.engine_cc} cc` : null],
        ] as Row[])),
    ["Color", l.color],
    ["Dueños", l.owners_count ? String(l.owners_count) : null],
    ["Factura", labelOf(INVOICE_TYPES, l.invoice_type)],
    ["Placas de", l.plates_state ? stateName(l.plates_state) : null],
    ["Tenencia al corriente", l.tenencia_al_corriente ? "Sí" : "No"],
  ];
  return (
    <dl className="grid gap-x-12 sm:grid-cols-2">
      {rows
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <div
            key={k}
            className="border-border flex items-baseline justify-between gap-4 border-b py-3"
          >
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-right font-semibold break-words">{v}</dd>
          </div>
        ))}
    </dl>
  );
}
