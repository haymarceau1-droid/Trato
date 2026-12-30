import Link from "next/link";
import { CaretRight, EnvelopeSimple, HandCoins, Handshake, SealCheck } from "@/components/ui/icons";
import { brand } from "@/config/brand";
import { MX_STATES } from "@/lib/constants";
import { FooterCta } from "./footer-cta";
import { Logo } from "./logo";

const cols = [
  {
    title: "Autos",
    links: [
      ["/autos", "Todos los autos"],
      ["/autos/sedan", "Sedanes"],
      ["/autos/suv", "SUV"],
      ["/autos/pickup", "Pickups"],
      ["/autos/hatchback", "Hatchbacks"],
    ],
  },
  {
    title: "Motos",
    links: [
      ["/motos", "Todas las motos"],
      ["/motos/scooter", "Scooters"],
      ["/motos/trabajo", "De trabajo"],
      ["/motos/deportiva", "Deportivas"],
      ["/motos/doble-proposito", "Doble propósito"],
    ],
  },
  {
    title: "Compra y vende bien",
    links: [
      ["/consejos", "Consejos para comprar seguro"],
      ["/como-vender", "Cómo vender rápido"],
      ["/estimar", "Estimar el precio de mi vehículo"],
      ["/precios", "Precios y planes"],
      ["/publicar", "Publicar mi vehículo"],
      ["/contacto", "Contacto"],
    ],
  },
];

const promises = [
  {
    icon: SealCheck,
    title: "Celular verificado",
    text: "Cada vendedor confirma su número por SMS.",
  },
  { icon: HandCoins, title: "Cero comisiones", text: "Vender y comprar aquí no te cuesta nada." },
  { icon: Handshake, title: "Pago en persona", text: "Revisas el vehículo y pagas al recibirlo." },
];

function StateLinks() {
  return (
    <ul className="flex flex-wrap gap-x-4 text-sm">
      {MX_STATES.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/autos/${s.slug}`}
            className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center"
          >
            {s.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="theme-dark bg-background text-foreground mt-8 pb-20 md:pb-0">
      <FooterCta />

      {/* Promesas */}
      <ul className="container-page grid gap-x-8 gap-y-4 py-10 sm:grid-cols-3 md:py-12">
        {promises.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3">
            <Icon className="text-primary mt-0.5 size-6 shrink-0" aria-hidden />
            <div>
              <p className="leading-tight font-semibold">{title}</p>
              <p className="text-muted-foreground mt-0.5 text-sm">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Enlaces */}
      <div className="container-page">
        <div className="border-border grid grid-cols-2 gap-x-6 gap-y-6 border-t py-8 md:grid-cols-[1.3fr_repeat(3,1fr)] md:gap-10 md:py-12">
          <div className="col-span-2 space-y-4 md:col-span-1">
            <Logo />
            <p className="text-muted-foreground max-w-xs text-sm">{brand.tagline}</p>
            <a
              href={`mailto:${brand.contactEmail}`}
              className="border-border hover:border-foreground inline-flex min-h-11 items-center gap-2 rounded-sm border px-4 text-sm font-medium"
            >
              <EnvelopeSimple className="size-4" aria-hidden /> {brand.contactEmail}
            </a>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title} className="last:col-span-2 md:last:col-span-1">
              <h3 className="text-muted-foreground mb-3 text-sm font-semibold">{c.title}</h3>
              <ul className="text-sm">
                {c.links.map(([href, label]) => (
                  <li key={href}>
                    <Link
                      href={href!}
                      className="hover:text-primary inline-flex min-h-11 min-w-11 items-center font-medium"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Estados: plegable en móvil para que el pie no sea interminable */}
      <nav aria-label="Autos por estado" className="container-page">
        <div className="border-border border-t py-2 md:py-8">
          <details className="group md:hidden">
            <summary className="text-muted-foreground flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold">
              Autos usados por estado
              <CaretRight
                className="size-5 rotate-90 transition-transform group-open:-rotate-90"
                aria-hidden
              />
            </summary>
            <StateLinks />
          </details>
          <div className="hidden md:block">
            <h3 className="text-muted-foreground mb-3 text-sm font-semibold">
              Autos usados por estado
            </h3>
            <StateLinks />
          </div>
        </div>
      </nav>

      {/* Marca grande + legal */}
      <div aria-hidden className="container-page select-none">
        {/* SVG con textLength: el nombre ocupa siempre el ancho exacto del contenedor, sin salirse ni cortarse. */}
        <svg viewBox="0 0 1000 150" className="block h-auto w-full" role="presentation">
          <defs>
            <linearGradient id="footer-mark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--foreground)", stopOpacity: 0.2 }} />
              <stop offset="1" style={{ stopColor: "var(--foreground)", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="150"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#footer-mark)"
            style={{ fontFamily: "var(--font-display)", fontSize: 210, textTransform: "uppercase" }}
          >
            {brand.name}
          </text>
        </svg>
      </div>
      <div className="container-page">
        <div className="border-border text-muted-foreground flex flex-col items-center justify-between gap-2 border-t py-4 text-xs md:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.name}. Hecho en México. {brand.name} no participa en
            las operaciones entre compradores y vendedores.
          </p>
          <p className="flex flex-wrap justify-center gap-x-5">
            {[
              ["/terminos", "Términos"],
              ["/privacidad", "Privacidad"],
              ["/cookies", "Cookies"],
              ["/privacidad#arco", "Derechos ARCO"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href!}
                className="hover:text-foreground inline-flex min-h-11 items-center underline"
              >
                {label}
              </Link>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
