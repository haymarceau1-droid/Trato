import { FacebookIcon } from "@/components/ui/facebook-icon";
import { brand } from "@/config/brand";

const ROWS = [
  ["Qué se vende", "Solo autos y motos", "De todo"],
  ["Quién vende", "Celular verificado por SMS", "Depende de su perfil de Facebook"],
  ["Cómo está", "Calificación de 0 a 100 de carrocería y mecánica", "Lo que escriba el vendedor"],
  ["Contacto", "WhatsApp o llamada, sin publicar tu número", "Messenger"],
  ["Moderación", "Tres reportes pausan el anuncio y lo revisamos", "Reportes de la comunidad"],
  ["Costo", "Gratis hasta 5 anuncios, sin comisión", "Gratis en ventas locales"],
] as const;

/** Comparativa honesta con Facebook Marketplace: solo hechos que podemos respaldar de nuestro lado. */
export function Comparison() {
  return (
    <section className="container-page py-16 md:py-28" aria-labelledby="comparativa">
      <h2 id="comparativa" className="title-xl max-w-5xl">
        ¿Y por qué no en Facebook Marketplace?
      </h2>
      <table className="mt-8 block w-full text-left md:mt-14 md:table">
        <caption className="sr-only">Comparación entre {brand.name} y Facebook Marketplace</caption>
        <thead className="block md:table-header-group">
          <tr className="grid grid-cols-2 gap-4 md:table-row">
            <th scope="col" className="hidden md:table-cell">
              <span className="sr-only">Tema</span>
            </th>
            <th scope="col" className="pb-4 font-bold md:text-lg">
              {brand.name}
            </th>
            <th scope="col" className="text-muted-foreground pb-4 font-medium md:text-lg">
              <span className="flex items-center gap-2">
                <FacebookIcon className="size-5 shrink-0" />
                <span>
                  <span className="max-md:hidden">Facebook </span>Marketplace
                </span>
              </span>
            </th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {ROWS.map(([label, us, them]) => (
            <tr
              key={label}
              className="border-border grid grid-cols-2 gap-x-4 border-t py-4 md:table-row md:py-0"
            >
              <th
                scope="row"
                className="text-muted-foreground col-span-2 mb-1 text-sm font-medium md:mb-0 md:w-[18%] md:py-6 md:pr-6 md:align-baseline md:text-base"
              >
                {label}
              </th>
              <td className="font-display text-lg leading-tight md:w-[50%] md:py-6 md:pr-10 md:align-baseline md:text-3xl">
                {us}
              </td>
              <td className="text-muted-foreground leading-snug md:py-6 md:align-baseline md:text-lg">
                {them}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-muted-foreground mt-6 max-w-2xl text-xs">
        Según lo que cada servicio ofrece públicamente; puede cambiar. Facebook y Marketplace son
        marcas de Meta Platforms, Inc.; {brand.name} no está afiliado a Meta.
      </p>
    </section>
  );
}
