import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { site } from "@/config/site";
import { MexicoFlag } from "@/components/ui/mexico-flag";
import { Faq } from "@/components/ui/faq";
import { Comparison } from "@/components/home/comparison";
import { VehicleDoors } from "@/components/home/vehicle-doors";
import { Habits } from "@/components/home/habits";
import { Sell } from "@/components/home/sell";
import { Explore } from "@/components/home/explore";
import { logoBrands } from "@/lib/brand-picks";
import { marketLine } from "@/lib/market-line";
import {
  getFavoriteIds,
  getLatest,
  getMarketStats,
  getStateCounts,
  getUser,
} from "@/lib/listings/queries";
import { EmptyState, LoadFailed } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/button";
import { LockedListings } from "@/components/home/locked-listings";
import { ListingGrid } from "@/components/listings/listing-card";
import { SearchBox } from "@/components/listings/search-box";

export const metadata: Metadata = {
  title: { absolute: `${brand.name} — Compra y vende autos y motos usados en México` },
  description: brand.shortDescription,
  alternates: { canonical: "/" },
};

const FAQ = [
  [
    "¿Cuánto cuesta vender mi auto o moto?",
    `Nada. Publicar, editar y renovar es gratis, y ${brand.name} no cobra comisión cuando lo vendes. Tú y el comprador cierran el trato directamente.`,
  ],
  [
    "¿Cómo sé que el vendedor es real?",
    "Los vendedores con “Teléfono verificado” confirmaron su celular con un código por SMS. Aun así, revisa siempre el vehículo en persona: factura original, tarjeta de circulación y consulta en el REPUVE.",
  ],
  [
    "¿Quién ve mi número de teléfono?",
    "Solo las personas que inician sesión y te contactan desde tu anuncio. Nunca se muestra en la página pública ni en Google, así evitas llamadas de spam.",
  ],
  [
    "¿Qué hago si me piden dinero antes de ver el auto?",
    "No lo des: es la estafa más común. Apartados, depósitos y “gastos de envío” son señal de alerta. Usa el botón Reportar y lo revisamos.",
  ],
  [
    "¿Cuánto dura mi anuncio y puedo cambiarlo?",
    `${site.listingTtlDays} días. Puedes editar precio y fotos, pausarlo, renovarlo o marcarlo como vendido cuando quieras desde Mis anuncios.`,
  ],
  [
    "¿Puedo pagar o cobrar dentro de la app?",
    `No, y es a propósito: ${brand.name} nunca toca tu dinero. El pago se hace en persona, al recibir el vehículo y firmar la compraventa.`,
  ],
] as const;

export default async function Home() {
  const user = await getUser();
  // Sin sesión no se consulta ni se envía ningún anuncio: la sección se muestra bloqueada.
  const [latest, stateCounts, market] = await Promise.all([
    user ? getLatest(6) : Promise.resolve(null),
    getStateCounts(),
    getMarketStats(),
  ]);
  const favorites = await getFavoriteIds(user?.id);
  // Pedir que inicien sesión para ver una lista vacía sería engañoso: se dice que aún no hay.
  const nothingToSee = user ? latest?.length === 0 : market?.active === 0;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: brand.name,
            url: site.url,
            inLanguage: "es-MX",
            potentialAction: {
              "@type": "SearchAction",
              target: `${site.url}/autos?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />

      {/* Portada: foto a pantalla completa, por debajo del menú flotante */}
      <section
        className="relative isolate -mt-20 flex min-h-svh flex-col justify-end overflow-hidden bg-[#141414] bg-cover bg-center text-white md:-mt-22"
        style={brand.heroImage ? { backgroundImage: `url(${brand.heroImage})` } : undefined}
      >
        {brand.heroImage ? (
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/70 to-black/45"
          />
        ) : null}
        {brand.heroImage ? (
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent"
          />
        ) : null}
        {/* Fundido de 70 px hacia el color de la página */}
        <div
          aria-hidden
          className="to-background absolute inset-x-0 bottom-0 -z-10 h-[70px] bg-gradient-to-b from-transparent"
        />
        <div className="container-page pt-28 pb-10 md:pb-16">
          <p className="mb-4 flex items-center gap-2.5 text-sm font-semibold [text-shadow:0_1px_10px_rgb(0_0_0/0.8)] md:text-base">
            <MexicoFlag className="size-5 shrink-0" />
            {marketLine(market)}
          </p>
          <h1 className="text-[10vw] leading-[0.96] tracking-[-0.045em] [text-shadow:0_2px_18px_rgb(0_0_0/0.55)] sm:text-[clamp(3.2rem,7.1vw,6.4rem)]">
            <span className="h1-in" style={{ "--i": 0 } as React.CSSProperties}>
              Tu próximo auto
            </span>
            <br />
            <span className="h1-in" style={{ "--i": 1 } as React.CSSProperties}>
              o moto,
            </span>
            <br className="sm:hidden" />{" "}
            <span className="h1-in text-primary" style={{ "--i": 2 } as React.CSSProperties}>
              sin sustos.
            </span>
          </h1>
          <SearchBox className="mt-8 md:mt-10" />
          <p className="mt-4 text-sm [text-shadow:0_1px_12px_rgb(0_0_0/0.8)] md:text-base">
            De particular a particular. Sin comisión y con vendedores que confirman su celular.
          </p>
        </div>
      </section>

      {/* Recién publicados */}
      <section className="container-page pt-14 md:pt-20" aria-labelledby="recientes">
        <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">
          <h2 id="recientes" className="title-xl">
            Recién publicados
          </h2>
          {user && (
            <Link
              href="/autos"
              className="shrink-0 font-semibold underline underline-offset-4"
              aria-label="Ver todos los vehículos publicados"
            >
              Ver todos
            </Link>
          )}
        </div>
        {!nothingToSee ? (
          !user ? (
            <LockedListings />
          ) : latest ? (
            <ListingGrid items={latest} favorites={favorites} />
          ) : (
            <LoadFailed />
          )
        ) : (
          <EmptyState
            title="Aún no hay autos ni motos publicados"
            hint="Publica el primero: es gratis, sin comisión y toma unos 3 minutos."
          >
            <LinkButton href="/publicar">Publicar el primero</LinkButton>
          </EmptyState>
        )}
      </section>

      <VehicleDoors />

      <Explore
        brands={{ autos: logoBrands("auto", 12), motos: logoBrands("moto") }}
        counts={stateCounts}
      />

      <Sell />
      <Comparison />
      <Habits />

      {/* FAQ */}
      <section className="py-16 md:py-28" aria-labelledby="faq">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20">
            <div>
              <h2 id="faq" className="title-lg">
                Preguntas frecuentes
              </h2>
              <p className="text-muted-foreground mt-3 max-w-sm">
                ¿No encuentras tu respuesta?{" "}
                <Link
                  href="/contacto"
                  className="text-foreground font-semibold underline underline-offset-4"
                >
                  Escríbenos
                </Link>
                .
              </p>
            </div>
            <Faq items={FAQ} />
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: FAQ.map(([q, a]) => ({
                  "@type": "Question",
                  name: q,
                  acceptedAnswer: { "@type": "Answer", text: a },
                })),
              }),
            }}
          />
        </div>
      </section>
    </>
  );
}
