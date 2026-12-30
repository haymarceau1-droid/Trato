import Link from "next/link";
import { LinkButton } from "@/components/ui/button";

const STEPS = [
  ["Publica", "Fotos, marca, modelo y precio. Tu borrador se guarda solo."],
  ["Te escriben", "Por WhatsApp o llamada. Tu número no aparece en Google ni en el anuncio."],
  ["Se ven", "En un lugar público, con los papeles a la vista. El pago es al entregar."],
] as const;

/** Banda roja a sangre: el letrero que en México va pintado en el parabrisas. */
export function Sell() {
  return (
    <section
      className="bg-primary text-primary-foreground overflow-hidden"
      aria-labelledby="vender"
    >
      <div className="container-page pt-10 pb-12 md:pt-16 md:pb-20">
        <h2 id="vender">
          <span className="sr-only">Se vende: publica tu auto o moto</span>
          {/* SVG con textLength: el letrero ocupa siempre el ancho exacto, sin cortarse. */}
          <svg viewBox="0 0 1000 150" className="block h-auto w-full" aria-hidden>
            <text
              x="0"
              y="146"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 204,
                fontWeight: 900,
                fontStretch: "100%",
              }}
            >
              SE VENDE
            </text>
          </svg>
        </h2>
        <ol className="mt-8 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-10">
          {STEPS.map(([title, text], i) => (
            <li key={title}>
              <h3 className="text-xl leading-tight lg:text-3xl">
                {i + 1}. {title}
              </h3>
              <p className="mt-2 max-w-xs md:text-lg">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-col gap-x-8 gap-y-2 sm:flex-row sm:items-center md:mt-12">
          <LinkButton href="/publicar" variant="dark" size="lg">
            Publicar mi vehículo gratis
          </LinkButton>
          <Link
            href="/estimar"
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            Estimar primero el precio
          </Link>
        </div>
      </div>
    </section>
  );
}
