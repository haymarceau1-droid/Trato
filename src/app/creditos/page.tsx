import type { Metadata } from "next";
import { Prose } from "@/components/static/prose";
import { DEMO_PHOTO_LICENSE, DEMO_PHOTOS } from "@/lib/demo-photos";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description: "Autores y licencias de las fotos usadas en los anuncios de demostración.",
  robots: { index: false },
};

export default function CreditsPage() {
  return (
    <Prose
      title="Créditos de fotos"
      intro="Los anuncios de demostración usan fotos publicadas en Flickr con licencia libre. Muestran el modelo, no un vehículo en venta. Difuminamos las matrículas y recortamos algunas."
    >
      <ul className="divide-border divide-y pl-0! [&_li]:list-none">
        {DEMO_PHOTOS.map((p) => (
          <li key={p.file} className="py-3">
            <a href={p.page} target="_blank" rel="noopener noreferrer">
              {p.title}
            </a>
            <span className="text-muted-foreground block">
              {p.author} ·{" "}
              <a href={DEMO_PHOTO_LICENSE.url} target="_blank" rel="noopener noreferrer license">
                {DEMO_PHOTO_LICENSE.name}
              </a>
            </span>
          </li>
        ))}
      </ul>
    </Prose>
  );
}
