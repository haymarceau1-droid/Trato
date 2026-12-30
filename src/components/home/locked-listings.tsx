import { Lock } from "@/components/ui/icons";
import { LinkButton } from "@/components/ui/button";
import { brand } from "@/config/brand";

// Encuadres de la foto de portada: dan color a las tarjetas sin mostrar ningún anuncio.
const CROPS = ["55% 32%", "88% 58%", "38% 30%", "70% 40%"];

/**
 * Vista bloqueada de «Recién publicados» para quien no ha iniciado sesión.
 * Son tarjetas de relleno sin datos reales: ningún anuncio llega al navegador.
 */
export function LockedListings() {
  return (
    // Las dos capas comparten celda: si el aviso es más alto que las tarjetas, la sección crece y no lo corta.
    <div className="isolate grid overflow-hidden *:col-start-1 *:row-start-1">
      <ul
        aria-hidden
        className="pointer-events-none grid grid-cols-2 gap-4 select-none lg:grid-cols-4"
      >
        {CROPS.map((position) => (
          <li key={position}>
            <div className="bg-muted aspect-[4/3] overflow-hidden rounded-md">
              <div
                className="size-full scale-110 bg-cover blur-[5px] brightness-75 saturate-150"
                style={
                  brand.heroImage
                    ? {
                        backgroundImage: `url(${brand.heroImage})`,
                        backgroundSize: "330%",
                        backgroundPosition: position,
                      }
                    : undefined
                }
              />
            </div>
            <div className="mt-3 space-y-2 blur-[5px]">
              <div className="bg-foreground/50 h-5 w-1/2 rounded-sm" />
              <div className="bg-foreground/25 h-4 w-4/5 rounded-sm" />
              <div className="bg-foreground/15 h-3.5 w-2/3 rounded-sm" />
            </div>
          </li>
        ))}
      </ul>
      <div className="z-10 grid place-items-center p-4">
        <div className="border-border bg-card w-full max-w-sm rounded-md border p-6 text-center shadow-lg">
          <Lock className="text-primary mx-auto size-7" aria-hidden />
          <h3 className="mt-2 text-2xl leading-tight">Inicia sesión para ver los vehículos</h3>
          <p className="text-muted-foreground mt-2 text-sm">
            Tu cuenta es gratis y toma menos de un minuto.
          </p>
          <LinkButton href="/acceder?next=/" className="mt-4 w-full">
            Iniciar sesión o registrarme
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
