import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/button";
import { ListingGrid } from "@/components/listings/listing-card";
import { getFavoriteIds, getLatest, getUser } from "@/lib/listings/queries";

export const metadata: Metadata = { title: "Anuncio no disponible", robots: { index: false } };

export default async function ListingGone() {
  const [latest, user] = await Promise.all([getLatest(4), getUser()]);
  const items = latest ?? [];
  const favorites = await getFavoriteIds(user?.id);
  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-lg text-center">
        <h1 className="text-3xl leading-tight md:text-4xl">Este vehículo ya no está disponible</h1>
        <p className="text-muted-foreground mt-2">
          Seguramente ya se vendió, venció o el vendedor lo retiró.{" "}
          {items.length > 0
            ? "Aquí tienes los más recientes."
            : "Puedes buscar otros autos y motos."}
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <LinkButton href="/autos">Ver autos</LinkButton>
          <LinkButton href="/motos" variant="outline">
            Ver motos
          </LinkButton>
        </div>
      </div>
      {items.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl">Anuncios recientes</h2>
          <ListingGrid items={items} favorites={favorites} />
        </section>
      )}
    </div>
  );
}
