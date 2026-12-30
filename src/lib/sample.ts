import type { Listing } from "@/types";
import { demoPhotos } from "@/lib/demo-photos";
import { slugify } from "@/lib/listings/slug";
import { buildTitle } from "@/lib/listings/title";

/** Fotos locales de la demo (public/demo): no dependen de ningún servicio externo. */
const photos = (listing: number) =>
  demoPhotos(listing).map((p) => ({ ...p, id: `${listing}-${p.position}` }));

/** Fin de un impulso ficticio (10 días desde ahora) para las páginas de ejemplo. */
export const sampleBoostEnd = () => new Date(Date.now() + 10 * 864e5).toISOString();

/** Anuncio ficticio para la página testigo /ejemplo (no toca la base de datos). */
export const sampleListing = (over: Partial<Listing> = {}): Listing => ({
  id: "00000000-0000-4000-8000-0000000000aa",
  user_id: "00000000-0000-4000-8000-00000000d3a0",
  vehicle_type: "auto",
  status: "active",
  slug: "jeep-wrangler-2012-sport-monterrey",
  title: "Jeep Wrangler 2012 Sport",
  brand: "Jeep",
  brand_slug: "jeep",
  model: "Wrangler",
  model_slug: "wrangler",
  version: "Sport",
  year: 2012,
  color: "Naranja",
  transmission: "manual",
  fuel: "gasolina",
  mileage_km: 118000,
  owners_count: 1,
  invoice_type: "original",
  plates_state: "nuevo-leon",
  tenencia_al_corriente: true,
  body_type: "suv",
  doors: 2,
  engine_liters: 3.6,
  traction: "4x4",
  moto_type: null,
  engine_cc: null,
  price_mxn: 319000,
  boosted_until: null,
  body_condition: 85,
  mechanical_condition: 90,
  negotiable: true,
  state: "nuevo-leon",
  city: "Monterrey",
  city_slug: "monterrey",
  description:
    "Vendo mi Wrangler por cambio de unidad. Un solo dueño, siempre con servicio en agencia (último hace 3 meses).\n\n- Factura original y tarjeta de circulación vigente.\n- Llantas nuevas, aire acondicionado funcionando.\n- Sin choques ni detalles mecánicos.\n\nSe puede revisar con tu mecánico de confianza. Trato en lugar público.",
  needs_review: false,
  review_reasons: [],
  reports_count: 0,
  created_at: new Date(Date.now() - 3 * 86_400_000).toISOString(),
  updated_at: new Date().toISOString(),
  expires_at: new Date(Date.now() + 57 * 86_400_000).toISOString(),
  views_count: 128,
  listing_photos: photos(29),
  ...over,
});

type Row = [
  listing: number,
  brand: string,
  model: string,
  year: number,
  price: number,
  km: number,
  body: Listing["body_type"],
  city: string,
  state: string,
];

const ROWS: Row[] = [
  [20, "Mazda", "Mazda 3", 2014, 215000, 99000, "hatchback", "Monterrey", "nuevo-leon"],
  [29, "Jeep", "Wrangler", 2012, 319000, 118000, "suv", "Puebla", "puebla"],
  [16, "Toyota", "RAV4", 2014, 265000, 104000, "suv", "Guadalajara", "jalisco"],
  [21, "Mazda", "CX-5", 2013, 229000, 113000, "suv", "Ciudad de México", "ciudad-de-mexico"],
  [24, "Honda", "CR-V", 2013, 235000, 116000, "suv", "Querétaro", "queretaro"],
  [2, "Nissan", "X-Trail", 2015, 239000, 108000, "suv", "León", "guanajuato"],
  [18, "Kia", "Forte", 2016, 178000, 92000, "sedan", "Mérida", "yucatan"],
  [10, "Volkswagen", "Golf", 2014, 225000, 94000, "hatchback", "Tijuana", "baja-california"],
  [4, "Nissan", "NP300", 2016, 259000, 126000, "pickup", "Hermosillo", "sonora"],
  [9, "Volkswagen", "Jetta", 2014, 189000, 102000, "sedan", "Saltillo", "coahuila"],
  [17, "Kia", "Rio", 2016, 159000, 86000, "hatchback", "Toluca", "estado-de-mexico"],
  [28, "Suzuki", "Swift", 2012, 118000, 103000, "hatchback", "Veracruz", "veracruz"],
];

const fromRow = (
  [listing, brand, model, year, price, km, body, city, state]: Row,
  i: number,
): Listing => {
  const title = buildTitle({ brand, model, year });
  return sampleListing({
    id: `00000000-0000-4000-8000-0000000001${String(i).padStart(2, "0")}`,
    brand,
    brand_slug: slugify(brand),
    model,
    model_slug: slugify(model),
    version: null,
    title,
    slug: slugify(`${title} ${city}`),
    year,
    price_mxn: price,
    mileage_km: km,
    body_type: body,
    city,
    state,
    city_slug: slugify(city),
    negotiable: i % 2 === 0,
    listing_photos: photos(listing),
  });
};

/** Similares al anuncio de ejemplo: cuatro SUV. */
export const sampleSimilar = (): Listing[] => ROWS.slice(2, 6).map(fromRow);

/** Doce anuncios ficticios para la página testigo de resultados; los dos primeros, destacados. */
export const sampleResults = (): Listing[] =>
  ROWS.map((row, i) => ({ ...fromRow(row, i), boosted_until: i < 2 ? sampleBoostEnd() : null }));
