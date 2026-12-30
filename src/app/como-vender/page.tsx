import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/button";
import { Guide } from "@/components/static/guide";

export const metadata: Metadata = {
  title: "Cómo vender rápido tu auto o moto",
  description:
    "Consejos para vender tu vehículo usado más rápido: fotos, precio, descripción y trato seguro.",
  alternates: { canonical: "/como-vender" },
};

export default function SellPage() {
  return (
    <Guide
      title="Cómo vender rápido"
      intro="No necesitas ser experto: con buenas fotos, un precio justo y un trato seguro, tu auto o moto se vende más rápido y con menos vueltas."
      aside={
        <aside className="border-border bg-card rounded-md border p-5" aria-labelledby="precio-t">
          <h2 id="precio-t" className="text-xl">
            ¿No sabes en cuánto venderlo?
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Llena los datos de tu vehículo y te armamos un texto para pedirle a una IA un rango de
            precio.
          </p>
          <LinkButton href="/estimar" variant="outline" className="mt-4 w-full">
            Estimar el precio
          </LinkButton>
        </aside>
      }
      steps={[
        {
          id: "fotos",
          title: "Toma fotos que vendan",
          body: (
            <ul>
              <li>Lava el vehículo y fotografía de día, en un lugar despejado.</li>
              <li>Sube al menos 6 fotos: frente, laterales, atrás, tablero, interior y motor.</li>
              <li>Pon como portada la mejor foto de 3/4 frontal.</li>
            </ul>
          ),
        },
        {
          id: "precio",
          title: "Pon un precio justo",
          body: (
            <p>
              Al publicar te mostramos el precio medio de anuncios similares cuando hay suficientes
              datos. Un precio cercano a ese promedio atrae más contactos. Si aceptas ofertas, marca{" "}
              <strong>Precio negociable</strong>.
            </p>
          ),
        },
        {
          id: "descripcion",
          title: "Escribe una descripción clara",
          body: (
            <ul>
              <li>Menciona servicios, llantas, detalles y razón de venta.</li>
              <li>Indica el tipo de factura y si la tenencia está al corriente.</li>
              <li>No escribas teléfono ni enlaces: te contactan por WhatsApp desde el anuncio.</li>
            </ul>
          ),
        },
        {
          id: "trato",
          title: "Cierra el trato con seguridad",
          body: (
            <ul>
              <li>Nunca pidas ni aceptes depósitos por adelantado; tampoco los des.</li>
              <li>Reúnete en un lugar público y acompañado.</li>
              <li>Cobra en el momento de la entrega y firma contrato de compraventa.</li>
              <li>
                Marca el anuncio como <strong>vendido</strong> en cuanto cierres.
              </li>
            </ul>
          ),
        },
      ]}
    >
      <LinkButton href="/publicar" size="lg">
        Publicar mi vehículo gratis
      </LinkButton>
    </Guide>
  );
}
