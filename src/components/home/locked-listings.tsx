import { Lock } from "@/components/ui/icons";
import { LinkButton } from "@/components/ui/button";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

// Encuadres de la foto de portada: dan color al mosaico sin mostrar ningún anuncio.
const CROPS = ["55% 32%", "88% 58%", "38% 30%", "70% 40%"];

/**
 * «Recién publicados» para quien no ha iniciado sesión: el aviso ocupa su propio lugar en el mosaico
 * y el resto son fotos de relleno desenfocadas. Ningún anuncio llega al navegador.
 */
export function LockedListings() {
  return (
    <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-md md:grid-cols-4 md:grid-rows-2">
      <div className="bg-foreground text-background col-span-2 flex flex-col justify-between gap-10 p-6 md:row-span-2 md:min-h-[32rem] md:p-10">
        <Lock className="size-9 md:size-12" aria-hidden />
        <div>
          <h3 className="text-[clamp(1.75rem,3.1vw,2.75rem)] leading-[1.04]">
            Inicia sesión para ver los vehículos
          </h3>
          <p className="mt-4 max-w-sm opacity-75">Es gratis y toma menos de un minuto.</p>
          <LinkButton
            href="/acceder?next=/"
            size="lg"
            className="mt-6 w-full px-3 whitespace-nowrap sm:w-auto sm:px-6"
          >
            Iniciar sesión o registrarme
          </LinkButton>
        </div>
      </div>
      {CROPS.map((position, i) => (
        <div
          key={position}
          aria-hidden
          className={cn(
            "bg-muted relative aspect-[4/3] overflow-hidden md:aspect-auto",
            i > 1 && "max-md:hidden",
          )}
        >
          <div
            className="absolute -inset-4 bg-cover blur-[6px] brightness-[0.65] saturate-150"
            style={
              brand.heroImage
                ? {
                    backgroundImage: `url(${brand.heroImage})`,
                    backgroundSize: "360%",
                    backgroundPosition: position,
                  }
                : undefined
            }
          />
          <Lock className="absolute top-4 left-4 size-5 text-white/80" />
        </div>
      ))}
    </div>
  );
}
