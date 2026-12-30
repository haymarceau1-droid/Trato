import type { Metadata } from "next";
import { Estimator } from "@/components/estimate/estimator";
import { getCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Estima el precio de tu auto o moto",
  description:
    "Cuéntanos de tu vehículo y te armamos un prompt listo para pegar en ChatGPT o cualquier IA y obtener un rango de precio de venta.",
  alternates: { canonical: "/estimar" },
};

export default function EstimatePage() {
  return (
    <div className="container-page py-8 md:py-12">
      <h1 className="text-4xl leading-[1.05] md:text-5xl">Estima el precio de tu vehículo</h1>
      <p className="text-muted-foreground mt-4 mb-8 max-w-2xl text-lg">
        Cuéntanos de tu auto o moto y te armamos un texto para pegar en ChatGPT o en la IA que uses.
        Te dará un rango de precio. No guardamos lo que escribes.
      </p>
      <Estimator catalog={{ auto: getCatalog("auto"), moto: getCatalog("moto") }} />
    </div>
  );
}
