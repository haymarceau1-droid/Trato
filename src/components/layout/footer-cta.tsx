"use client";

import { usePathname } from "next/navigation";
import { LinkButton } from "@/components/ui/button";

/** Solo donde la persona está pensando en comprar y aún no ve anuncios. En el resto del sitio estorba. */
const PAGES = ["/", "/consejos"];

export function FooterCta() {
  const path = usePathname();
  if (!PAGES.includes(path)) return null;
  return (
    <div className="container-page pt-8">
      <div className="bg-primary text-primary-foreground flex flex-col gap-5 rounded-md p-6 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="max-w-xl">
          <h2 className="text-3xl leading-tight md:text-4xl">
            Tu siguiente auto o moto está a un mensaje.
          </h2>
          <p className="mt-2 text-sm opacity-90 md:text-base">
            Busca con calma, revisa en persona y paga al recibirlo.
          </p>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3">
          <LinkButton
            href="/autos"
            variant="dark"
            size="lg"
            className="px-3 whitespace-nowrap sm:px-6"
          >
            Ver autos
          </LinkButton>
          <LinkButton
            href="/motos"
            variant="inverse"
            size="lg"
            className="px-3 whitespace-nowrap sm:px-6"
          >
            Ver motos
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
