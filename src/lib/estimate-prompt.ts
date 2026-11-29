import { stateBySlug } from "@/lib/constants";

export type EstimateInput = {
  type: "auto" | "moto";
  brand: string;
  model: string;
  version: string;
  year: string;
  km: string;
  transmission: string;
  fuel: string;
  state: string;
  city: string;
  mechanical: string;
  body: string;
  owners: string;
  invoice: string;
  service: string;
  accidents: string;
  notes: string;
};

export const emptyEstimate: EstimateInput = {
  type: "auto",
  brand: "",
  model: "",
  version: "",
  year: "",
  km: "",
  transmission: "",
  fuel: "",
  state: "",
  city: "",
  mechanical: "",
  body: "",
  owners: "",
  invoice: "",
  service: "",
  accidents: "",
  notes: "",
};

/** ¿Hay lo mínimo para armar un prompt útil? */
export const canBuildPrompt = (i: EstimateInput) =>
  Boolean(i.brand.trim() && i.model.trim() && /^\d{4}$/.test(i.year.trim()) && i.km.trim());

/**
 * Arma el prompt para pegar en ChatGPT, Claude, Gemini, etc. Solo incluye lo que la persona llenó,
 * para no inducir a la IA a suponer datos inexistentes.
 */
export function buildEstimatePrompt(i: EstimateInput): string {
  const noun = i.type === "auto" ? "auto" : "moto";
  const place = [i.city.trim(), stateBySlug(i.state)?.name].filter(Boolean).join(", ");
  const km = Number(i.km.replace(/[^\d]/g, ""));
  const rows: [string, string][] = [
    ["Tipo", noun],
    ["Marca", i.brand.trim()],
    ["Modelo", i.model.trim()],
    ["Versión", i.version.trim()],
    ["Año", i.year.trim()],
    ["Kilometraje", km ? `${km.toLocaleString("es-MX")} km` : i.km.trim()],
    ["Transmisión", i.transmission],
    ["Combustible", i.fuel],
    ["Ubicación", place],
    ["Estado mecánico", i.mechanical],
    ["Estado de carrocería y pintura", i.body],
    ["Dueños anteriores", i.owners],
    ["Factura", i.invoice],
    ["Servicios de mantenimiento", i.service],
    ["Accidentes o golpes", i.accidents],
    ["Notas", i.notes.trim()],
  ];
  const data = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `- ${k}: ${v}`)
    .join("\n");

  return `Actúa como un experto en valuación de autos y motos usados en México. Quiero saber en cuánto puedo vender mi ${noun} entre particulares.

Datos del vehículo:
${data}

Con esta información, dame:
1. Un rango de precio de venta realista en pesos mexicanos (MXN): un precio mínimo, uno recomendado para publicar y uno máximo.
2. Los factores que más suben o bajan el valor en este caso.
3. Una sugerencia de cuánto margen dejar para negociar.
4. Qué datos o documentos adicionales me ayudarían a cobrar mejor.

Reglas: usa tu conocimiento del mercado mexicano de usados y explica tus suposiciones. Si no tienes datos suficientes del modelo, dilo claramente en lugar de inventar cifras, y dime qué anuncios similares debería comparar en sitios de venta de usados. Responde en español y de forma breve.`;
}
