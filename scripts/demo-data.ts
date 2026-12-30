import { buildTitle } from "../src/lib/listings/title";
import { slugify } from "../src/lib/listings/slug";

const CITIES: [string, string][] = [
  ["ciudad-de-mexico", "Ciudad de México"],
  ["nuevo-leon", "Monterrey"],
  ["jalisco", "Guadalajara"],
  ["puebla", "Puebla"],
  ["queretaro", "Querétaro"],
  ["guanajuato", "León"],
  ["yucatan", "Mérida"],
  ["baja-california", "Tijuana"],
  ["estado-de-mexico", "Naucalpan"],
  ["veracruz", "Veracruz"],
];

type Auto = [
  brand: string,
  model: string,
  version: string,
  year: number,
  price: number,
  km: number,
  body: string,
  trans: "manual" | "automatica",
  liters: number,
  color: string,
];
// Modelo, año y color siguen a la foto de cada anuncio (src/lib/demo-photos.ts): no los cambies por separado.
const AUTOS: Auto[] = [
  ["Nissan", "Note", "Advance", 2014, 139000, 98000, "hatchback", "automatica", 1.6, "Gris"],
  ["Nissan", "March", "Advance", 2012, 98000, 121000, "hatchback", "manual", 1.6, "Negro"],
  ["Nissan", "X-Trail", "Exclusive", 2015, 239000, 108000, "suv", "automatica", 2.5, "Rojo"],
  ["Nissan", "Juke", "Exclusive", 2012, 165000, 117000, "suv", "automatica", 1.6, "Azul"],
  ["Nissan", "NP300", "Doble cabina", 2016, 259000, 126000, "pickup", "manual", 2.5, "Blanco"],
  ["Chevrolet", "Aveo", "LT", 2010, 79000, 143000, "hatchback", "manual", 1.6, "Azul"],
  ["Chevrolet", "Cruze", "LT", 2012, 128000, 119000, "sedan", "automatica", 1.8, "Rojo"],
  ["Chevrolet", "Spark", "LS", 2012, 84000, 112000, "hatchback", "manual", 1.2, "Azul"],
  ["Chevrolet", "Silverado", "LT", 2014, 365000, 138000, "pickup", "automatica", 5.3, "Negro"],
  ["Volkswagen", "Jetta", "Highline", 2014, 189000, 102000, "sedan", "automatica", 1.4, "Plata"],
  [
    "Volkswagen",
    "Golf",
    "Comfortline",
    2014,
    225000,
    94000,
    "hatchback",
    "automatica",
    1.4,
    "Azul",
  ],
  ["Volkswagen", "Tiguan", "Track & Fun", 2010, 159000, 136000, "suv", "automatica", 2.0, "Plata"],
  ["Volkswagen", "Polo", "Highline", 2015, 172000, 87000, "hatchback", "manual", 1.2, "Gris"],
  ["Toyota", "Corolla", "LE", 2009, 119000, 158000, "sedan", "automatica", 1.8, "Azul"],
  ["Toyota", "Yaris", "Sedán", 2007, 89000, 164000, "sedan", "manual", 1.5, "Plata"],
  ["Toyota", "Highlander", "Limited", 2014, 309000, 111000, "suv", "automatica", 3.5, "Negro"],
  ["Toyota", "RAV4", "XLE", 2014, 265000, 104000, "suv", "automatica", 2.5, "Gris"],
  ["Kia", "Rio", "EX", 2016, 159000, 86000, "hatchback", "automatica", 1.6, "Rojo"],
  ["Kia", "Forte", "LX", 2016, 178000, 92000, "sedan", "manual", 1.8, "Rojo"],
  ["Kia", "Sportage", "LX", 2016, 249000, 97000, "suv", "automatica", 2.0, "Blanco"],
  [
    "Mazda",
    "Mazda 3",
    "s Grand Touring",
    2014,
    215000,
    99000,
    "hatchback",
    "automatica",
    2.5,
    "Rojo",
  ],
  ["Mazda", "CX-5", "i Grand Touring", 2013, 229000, 113000, "suv", "automatica", 2.0, "Azul"],
  ["Mazda", "Mazda 2", "Touring", 2011, 109000, 127000, "hatchback", "manual", 1.5, "Negro"],
  ["Honda", "Civic", "EX", 2012, 162000, 124000, "sedan", "automatica", 1.8, "Plata"],
  ["Honda", "CR-V", "LX", 2013, 235000, 116000, "suv", "automatica", 2.4, "Negro"],
  ["Ford", "Fiesta", "SE", 2014, 132000, 95000, "sedan", "automatica", 1.6, "Rojo"],
  ["Ford", "Ranger", "XLT", 2011, 149000, 147000, "pickup", "manual", 2.3, "Plata"],
  ["Hyundai", "i10", "GLS", 2012, 92000, 109000, "hatchback", "manual", 1.1, "Rojo"],
  ["Suzuki", "Swift", "GLX", 2012, 118000, 103000, "hatchback", "manual", 1.4, "Gris"],
  ["Jeep", "Wrangler", "Sport", 2012, 319000, 118000, "suv", "manual", 3.6, "Naranja"],
];

type Moto = [
  brand: string,
  model: string,
  year: number,
  price: number,
  km: number,
  type: string,
  cc: number,
  color: string,
];
const MOTOS: Moto[] = [
  ["Bajaj", "Pulsar 180", 2012, 17500, 34000, "naked", 180, "Rojo"],
  ["Suzuki", "DR-Z400", 2009, 68000, 27000, "doble_proposito", 398, "Negro"],
  ["Honda", "Hornet", 2005, 46000, 41000, "naked", 250, "Azul"],
  ["Ducati", "Monster", 2010, 129000, 23000, "naked", 1078, "Rojo"],
  ["Vespa", "LX 150", 2010, 45000, 19000, "scooter", 150, "Negro"],
  ["Honda", "CBR 600RR", 2006, 98000, 31000, "deportiva", 599, "Negro"],
  ["Suzuki", "V-Strom 650", 2005, 72000, 48000, "touring", 645, "Azul"],
  ["Yamaha", "Vino 125", 2008, 22000, 16000, "scooter", 125, "Rojo"],
  ["Triumph", "Street Triple", 2010, 108000, 26000, "naked", 675, "Negro"],
  ["Yamaha", "R1", 2015, 265000, 18000, "deportiva", 998, "Rojo"],
  ["Suzuki", "Boulevard M50", 2010, 85000, 29000, "chopper", 805, "Negro"],
  ["Suzuki", "Burgman 125", 2010, 32000, 22000, "scooter", 125, "Rojo"],
  ["Kawasaki", "Ninja 650", 2010, 79000, 24000, "deportiva", 649, "Azul"],
  ["Triumph", "Thruxton", 2008, 112000, 21000, "naked", 865, "Azul"],
  ["Harley-Davidson", "Heritage Classic", 2008, 195000, 32000, "chopper", 1584, "Blanco"],
];

const pick = <T>(arr: T[], i: number) => arr[i % arr.length]!;

export const demoId = (i: number) => `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`;

export function buildDemoRows(userId: string) {
  return [
    ...AUTOS.map(([brand, model, version, year, price, km, body, trans, liters, color], i) => ({
      vehicle_type: "auto",
      brand,
      model,
      version,
      year,
      color,
      price_mxn: price,
      mileage_km: km,
      body_type: body,
      transmission: trans,
      engine_liters: liters,
      doors:
        model === "Wrangler" || model === "Ranger"
          ? 2
          : body === "hatchback" || body === "suv"
            ? 5
            : 4,
      traction: model === "Wrangler" ? "4x4" : body === "pickup" || body === "suv" ? "4x2" : null,
      fuel: "gasolina",
      i,
    })),
    ...MOTOS.map(([brand, model, year, price, km, type, cc, color], i) => ({
      vehicle_type: "moto",
      brand,
      model,
      version: null,
      year,
      color,
      price_mxn: price,
      mileage_km: km,
      moto_type: type,
      engine_cc: cc,
      transmission: type === "scooter" ? "automatica" : "manual",
      fuel: "gasolina",
      i: i + 100,
    })),
  ].map(({ i, ...v }) => {
    const [state, city] = pick(CITIES, i);
    const title = buildTitle({ brand: v.brand, model: v.model, year: v.year, version: v.version });
    return {
      id: demoId(i),
      user_id: userId,
      ...v,
      title,
      slug: slugify(`${title} ${city}`),
      brand_slug: slugify(v.brand),
      model_slug: slugify(v.model),
      owners_count: 1 + (i % 2),
      invoice_type: pick(["original", "original", "refacturado"], i),
      tenencia_al_corriente: i % 5 !== 0,
      body_condition: 55 + ((i * 7) % 45),
      mechanical_condition: 50 + ((i * 11) % 50),
      negotiable: i % 2 === 0,
      state,
      city,
      city_slug: slugify(city),
      plates_state: state,
      description: `${title} en excelente estado. Servicios al corriente, factura vigente y lista para trámite. Se puede revisar con mecánico. Trato en lugar público.`,
      created_at: new Date(Date.now() - (i % 20) * 86_400_000).toISOString(),
    };
  });
}
