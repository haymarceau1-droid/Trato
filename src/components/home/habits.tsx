import Link from "next/link";
import { site } from "@/config/site";

const link = "font-semibold underline underline-offset-4";

/** Bloque invertido: una regla que manda sobre las demás y tres que la acompañan. */
export function Habits() {
  return (
    <section className="bg-foreground text-background" aria-labelledby="seguro">
      <div className="container-page grid gap-12 py-16 md:py-28 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <h2 id="seguro" className="text-[clamp(2.5rem,6.6vw,5.6rem)] leading-[0.96]">
            No des ni un peso sin ver el auto.
          </h2>
          <p className="mt-6 max-w-md text-lg opacity-80 md:mt-8">
            Pedir un anticipo para “apartarlo” es la estafa más común. Se paga al recibir el
            vehículo, con los papeles en la mano.
          </p>
        </div>
        <ul className="space-y-8 lg:pt-3">
          <li>
            <h3 className="text-2xl leading-tight md:text-3xl">Consulta el REPUVE</h3>
            <p className="mt-1.5 opacity-80">
              Con la placa o el NIV sabes si tiene reporte de robo.{" "}
              <a href={site.repuveUrl} target="_blank" rel="noopener noreferrer" className={link}>
                Es gratis
              </a>
              .
            </p>
          </li>
          <li>
            <h3 className="text-2xl leading-tight md:text-3xl">Pide la factura original</h3>
            <p className="mt-1.5 opacity-80">
              El nombre y el NIV deben coincidir con el vehículo y la tarjeta de circulación.
            </p>
          </li>
          <li>
            <h3 className="text-2xl leading-tight md:text-3xl">Ve de día y acompañado</h3>
            <p className="mt-1.5 opacity-80">
              En un lugar con gente. Si puedes, lleva a tu mecánico.
            </p>
          </li>
          <li>
            <Link href="/consejos" className={`${link} inline-flex min-h-11 items-center`}>
              Leer la guía completa
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
