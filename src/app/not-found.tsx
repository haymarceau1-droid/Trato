import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60dvh] place-items-center py-16 text-center">
      <div className="space-y-4">
        <p className="text-primary font-display text-6xl">404</p>
        <h1 className="text-3xl leading-tight md:text-4xl">No encontramos esa página</h1>
        <p className="text-muted-foreground">
          El enlace puede estar mal escrito o la página ya no existe. Tus anuncios y favoritos están
          a salvo.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <LinkButton href="/autos">Ver autos</LinkButton>
          <LinkButton href="/motos" variant="outline">
            Ver motos
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
