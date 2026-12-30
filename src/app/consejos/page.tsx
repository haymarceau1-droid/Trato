import type { Metadata } from "next";
import { site } from "@/config/site";
import { Guide } from "@/components/static/guide";

export const metadata: Metadata = {
  title: "Consejos para comprar seguro",
  description:
    "Guía anti-estafas para comprar autos y motos usados en México: anticipos, REPUVE, factura, revisión mecánica y trato en persona.",
  alternates: { canonical: "/consejos" },
};

const ALERTS = [
  "Precio muy por debajo del mercado.",
  "Urgencia: “hay otro comprador, apártalo ya”.",
  "El vendedor está “fuera del país” o “en una plataforma petrolera”.",
  "Quiere platicar por enlaces raros o te pide códigos que llegan por SMS.",
];

export default function TipsPage() {
  return (
    <Guide
      title="Consejos para comprar seguro"
      intro="Comprar un auto o una moto usados puede ser tranquilo y seguro. Con estos seis pasos sabrás qué revisar, qué pedir y cuándo decir que no."
      aside={
        <aside className="border-border bg-card rounded-md border p-5" aria-labelledby="alertas">
          <h2 id="alertas" className="text-xl">
            Señales de alerta
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm">
            {ALERTS.map((a) => (
              <li key={a} className="flex items-start gap-2.5">
                <span aria-hidden className="bg-primary mt-1.5 size-1.5 shrink-0 rounded-full" />
                {a}
              </li>
            ))}
          </ul>
          <p className="border-border text-muted-foreground mt-4 border-t pt-4 text-sm">
            Si algo no te late, <strong className="text-foreground">no sigas</strong> y usa el botón
            Reportar del anuncio.
          </p>
        </aside>
      }
      steps={[
        {
          id: "anticipos",
          title: "Nunca des anticipos para “apartar”",
          body: (
            <p>
              Nadie legítimo necesita dinero antes de que veas el vehículo. Si te piden un depósito,
              apartado o “gastos de envío”, es la señal más común de estafa. Paga solo cuando tengas
              el vehículo y los papeles frente a ti.
            </p>
          ),
        },
        {
          id: "repuve",
          title: "Verifica el vehículo en el REPUVE",
          body: (
            <p>
              El Registro Público Vehicular te dice si un auto o moto tiene reporte de robo.
              Consulta con el número de serie (NIV) o las placas en el{" "}
              <a href={site.repuveUrl} target="_blank" rel="noopener noreferrer">
                sitio oficial del REPUVE
              </a>
              . Compara que el NIV del vehículo coincida con el de la factura y la tarjeta de
              circulación.
            </p>
          ),
        },
        {
          id: "factura",
          title: "Revisa la factura original",
          body: (
            <ul>
              <li>
                Pide la factura original (o refacturación con su factura de origen) y revisa que
                esté a nombre del vendedor o endosada correctamente.
              </li>
              <li>
                Desconfía de “carta factura” sin documentos de respaldo o facturas de aseguradora no
                declaradas.
              </li>
              <li>Confirma que la tenencia y las verificaciones estén al corriente.</li>
            </ul>
          ),
        },
        {
          id: "lugar",
          title: "Reúnete en un lugar público",
          body: (
            <p>
              Elige un estacionamiento de plaza comercial o una zona concurrida y de día. Ve
              acompañado y avisa a alguien dónde estarás. No des tu domicilio.
            </p>
          ),
        },
        {
          id: "prueba",
          title: "Revisa y prueba el vehículo",
          body: (
            <ul>
              <li>Haz una prueba de manejo y, si puedes, llévalo con un mecánico de confianza.</li>
              <li>
                Revisa que el kilometraje sea coherente con el desgaste de pedales, volante y
                asientos.
              </li>
              <li>Busca señales de choques: pintura dispareja, holguras en puertas y cofre.</li>
            </ul>
          ),
        },
        {
          id: "pago",
          title: "Cuida tu forma de pago",
          body: (
            <p>
              Evita cargar efectivo en grandes cantidades: usa transferencia o cheque de caja{" "}
              <strong>en el momento de la entrega</strong> y firma contrato de compraventa. Haz el
              cambio de propietario y baja de placas de inmediato.
            </p>
          ),
        },
      ]}
    />
  );
}
