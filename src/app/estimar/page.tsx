import type { Metadata } from "next";
import { Estimator } from "@/components/estimate/estimator";

export const metadata: Metadata = {
  title: "Estima el precio de tu auto o moto",
  description:
    "Cuéntanos de tu vehículo y te armamos un prompt listo para pegar en ChatGPT o cualquier IA y obtener un rango de precio de venta.",
  alternates: { canonical: "/estimar" },
};

export default function EstimatePage() {
  return (
    <div className="container-page py-10">
      <h1 className="text-4xl md:text-5xl">Estima el precio de tu vehículo</h1>
      <p className="text-muted-foreground mt-3 mb-8 max-w-2xl text-lg">
        Llena los datos de tu auto o moto y copia el prompt que armamos. Pégalo en ChatGPT o en la
        IA que uses y pide un rango de precio. No guardamos lo que escribes.
      </p>
      <Estimator />
    </div>
  );
}
