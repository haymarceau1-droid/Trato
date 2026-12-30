import { Check } from "@/components/ui/icons";
import { FacebookIcon } from "@/components/ui/facebook-icon";
import { brand } from "@/config/brand";

type Cell = { ok?: boolean; text: string; short?: string };
const ROWS: { label: string; us: Cell; them: Cell }[] = [
  {
    label: "Enfoque",
    us: { ok: true, text: "Solo autos y motos", short: "Solo autos y motos" },
    them: { text: "Todo tipo de productos", short: "De todo un poco" },
  },
  {
    label: "Vendedor",
    us: {
      ok: true,
      text: "Celular verificado por SMS, con distintivo",
      short: "Celular verificado",
    },
    them: { text: "Depende del perfil de Facebook", short: "Según su perfil" },
  },
  {
    label: "Contacto",
    us: {
      ok: true,
      text: "WhatsApp o llamada; tu número nunca se publica",
      short: "WhatsApp o llamada",
    },
    them: { text: "Mensajes por Messenger", short: "Messenger" },
  },
  {
    label: "Estado del vehículo",
    us: {
      ok: true,
      text: "Calificación de 0 a 100 de carrocería y mecánica",
      short: "Nota de 0 a 100",
    },
    them: { text: "Descripción del vendedor", short: "Texto libre" },
  },
  {
    label: "Moderación",
    us: {
      ok: true,
      text: "Revisamos anuncios sospechosos y reportes; 3 reportes pausan el anuncio",
      short: "Anuncios revisados",
    },
    them: { text: "Reportes de la comunidad", short: "Reportes" },
  },
  {
    label: "Costo para particulares",
    us: { ok: true, text: "Gratis hasta 5 anuncios, sin comisión", short: "Gratis, sin comisión" },
    them: { ok: true, text: "Gratis en ventas locales", short: "Gratis en local" },
  },
];

const NOTE = `Comparación basada en lo que cada servicio ofrece públicamente y puede cambiar. Facebook y Marketplace son marcas de Meta Platforms, Inc.; ${brand.name} no está afiliado a Meta.`;

function Value({ cell, short }: { cell: Cell; short?: boolean }) {
  return (
    <span className="flex items-start gap-2">
      {cell.ok ? (
        <Check weight="bold" className="text-primary mt-0.5 size-4 shrink-0" aria-label="Sí" />
      ) : (
        <span aria-hidden className="text-muted-foreground mt-0.5 w-4 shrink-0 text-center">
          –
        </span>
      )}
      <span>{short ? (cell.short ?? cell.text) : cell.text}</span>
    </span>
  );
}

/** Comparativa honesta con Facebook Marketplace: solo hechos que podemos respaldar de nuestro lado. */
export function Comparison() {
  return (
    <section className="container-page py-12 md:py-16" aria-labelledby="comparativa">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
        <div>
          <h2 id="comparativa" className="text-3xl md:text-4xl">
            {brand.name} frente a Facebook Marketplace
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl">
            Marketplace sirve para casi todo. Aquí solo hay autos y motos: vendedores con celular
            verificado, el estado de cada vehículo a la vista y anuncios moderados.
          </p>
          <p className="text-muted-foreground mt-6 hidden text-xs lg:block">{NOTE}</p>
        </div>
        <div>
          <div className="border-border bg-card overflow-hidden rounded-md border md:hidden">
            <div className="border-border grid grid-cols-2 border-b">
              <p className="bg-primary-soft border-primary border-t-2 p-3 text-center font-bold">
                {brand.name}
              </p>
              <p className="flex items-center justify-center gap-2 p-3 text-sm font-bold">
                <FacebookIcon className="size-5 shrink-0" /> Marketplace
              </p>
            </div>
            {ROWS.map((r) => (
              <div key={r.label} className="border-border grid grid-cols-2 border-b last:border-0">
                <div className="bg-primary-soft/50 p-3 text-sm font-semibold">
                  <p className="text-muted-foreground mb-1.5 text-xs">{r.label}</p>
                  <span className="sr-only">{brand.name}: </span>
                  <Value cell={r.us} short />
                </div>
                <div className="text-muted-foreground p-3 pt-[2.125rem] text-sm">
                  <span className="sr-only">Facebook Marketplace: </span>
                  <Value cell={r.them} short />
                </div>
              </div>
            ))}
          </div>

          <div className="border-border bg-card hidden overflow-x-auto rounded-md border md:block">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <caption className="sr-only">
                Comparación entre {brand.name} y Facebook Marketplace
              </caption>
              <thead>
                <tr className="border-border border-b">
                  <th scope="col" className="p-4" />
                  <th
                    scope="col"
                    className="bg-primary-soft border-primary border-t-2 p-4 text-lg font-bold"
                  >
                    {brand.name}
                  </th>
                  <th scope="col" className="p-4 text-base font-bold">
                    <span className="flex items-center gap-2">
                      <FacebookIcon className="size-6 shrink-0" />
                      Facebook Marketplace
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label} className="border-border border-b last:border-0">
                    <th scope="row" className="w-1/4 p-4 font-semibold">
                      {r.label}
                    </th>
                    <td className="bg-primary-soft/50 p-4 font-semibold">
                      <Value cell={r.us} />
                    </td>
                    <td className="text-muted-foreground p-4">
                      <Value cell={r.them} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground mt-4 text-xs lg:hidden">{NOTE}</p>
        </div>
      </div>
    </section>
  );
}
