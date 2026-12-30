/** "Mazda" + "Mazda 3" → "Mazda 3": algunos modelos ya llevan la marca en el nombre. */
export const vehicleName = (brand: string, model: string) =>
  model.toLowerCase().startsWith(`${brand.toLowerCase()} `) ? model : `${brand} ${model}`;

export const buildTitle = (p: {
  brand: string;
  model: string;
  year: number;
  version?: string | null;
}) =>
  [vehicleName(p.brand, p.model), p.year, p.version]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
