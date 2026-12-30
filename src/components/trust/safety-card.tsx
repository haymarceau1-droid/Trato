import Link from "next/link";
import { Check } from "@/components/ui/icons";
import { tList } from "@/i18n";
import { brand } from "@/config/brand";
import { site } from "@/config/site";

/** Qué revisar antes de pagar y qué papel tiene la plataforma, juntos y una sola vez por anuncio. */
export function SafetyCard() {
  return (
    <aside
      className="border-border bg-card overflow-hidden rounded-md border"
      aria-label="Consejos anti-estafa y responsabilidad"
    >
      <div className="p-5 md:p-7">
        <h2 className="text-2xl">Antes de dar un peso</h2>
        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {tList("scam.items").map((i) => (
            <li key={i} className="flex items-start gap-3">
              <Check weight="bold" className="text-success mt-0.5 size-5 shrink-0" aria-hidden />
              {i}
            </li>
          ))}
        </ul>
        <p className="mt-4 flex flex-wrap gap-x-6 text-sm font-semibold">
          <a
            href={site.repuveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            Consultar el REPUVE
          </a>
          <Link
            href="/consejos"
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            Guía completa anti-estafa
          </Link>
        </p>
      </div>
      <div className="border-border border-t p-5 text-sm md:px-7">
        <p className="font-semibold">En {brand.name} no hay lugar para las estafas</p>
        <p className="text-muted-foreground mt-1.5 max-w-prose leading-relaxed">
          Revisamos los reportes y retiramos los anuncios sospechosos. {brand.name} solo conecta a
          quien vende con quien compra: no participa en la compraventa ni en los pagos, y no puede
          ser responsable de lo que acuerdes o pagues fuera de la plataforma. Más detalles en los{" "}
          <Link href="/terminos" className="text-foreground underline underline-offset-4">
            términos de uso
          </Link>
          .
        </p>
      </div>
    </aside>
  );
}
