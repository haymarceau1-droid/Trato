import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { site } from "@/config/site";
import { createClient } from "@/lib/supabase/server";
import { createPublicClient } from "@/lib/supabase/public";
import { supabaseConfigured } from "@/lib/supabase/env";
import type { Listing, PublicProfile } from "@/types";
import type { VehicleType } from "@/lib/constants";
import type { Filters } from "./filters-url";

const SELECT = "*, listing_photos(id, storage_path, position)";
const ordered = { referencedTable: "listing_photos" } as const;

/** Etiqueta de caché de todo lo público que depende de los anuncios (portada, conteos, cifras). */
export const LISTINGS_TAG = "listings";

/**
 * Guarda en caché solo respuestas buenas: si la base falla, la función lanza (no se guarda nada)
 * y el respaldo se aplica fuera. Así un fallo de un segundo no deja la portada vacía un minuto.
 */
function cachedPublic<A extends unknown[], T>(
  key: string,
  revalidate: number,
  fallback: T,
  fn: (...args: A) => Promise<T>,
) {
  const cached = unstable_cache(fn, [key], { revalidate, tags: [LISTINGS_TAG] });
  return (...args: A) => safe(fallback, () => cached(...args));
}

/** Si Supabase no está configurado (primer arranque) las páginas públicas se muestran vacías. */
async function safe<T>(fallback: T, fn: () => Promise<T>): Promise<T> {
  if (!supabaseConfigured) return fallback;
  try {
    return await fn();
  } catch (e) {
    console.error(e);
    return fallback;
  }
}

export const getUser = cache(async () => {
  if (!supabaseConfigured) return null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) return null;
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", data.user.id)
      .single();
    return { id: data.user.id, email: data.user.email ?? null, profile };
  } catch (e) {
    console.error(e);
    return null;
  }
});

/** Aplica los filtros a una consulta de `listings` (con o sin el rango de precio). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function applyFilters(q: any, f: Filters, { price = true }: { price?: boolean } = {}) {
  q = q
    .eq("vehicle_type", f.type)
    .eq("status", "active")
    .gt("expires_at", new Date().toISOString());
  if (f.q) {
    const text = f.q.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    q = q.textSearch("search", text, { type: "websearch", config: "spanish" });
  }
  if (f.state) q = q.eq("state", f.state);
  if (f.city) q = q.eq("city_slug", f.city);
  if (f.brand) q = q.eq("brand_slug", f.brand);
  if (f.model) q = q.eq("model_slug", f.model);
  if (f.body) q = q.eq(f.type === "auto" ? "body_type" : "moto_type", f.body);
  if (f.yearMin) q = q.gte("year", f.yearMin);
  if (f.yearMax) q = q.lte("year", f.yearMax);
  if (price && f.priceMin) q = q.gte("price_mxn", f.priceMin);
  if (price && f.priceMax) q = q.lte("price_mxn", f.priceMax);
  if (f.kmMax) q = q.lte("mileage_km", f.kmMax);
  if (f.transmission) q = q.eq("transmission", f.transmission);
  if (f.fuel) q = q.eq("fuel", f.fuel);
  if (f.ccMin) q = q.gte("engine_cc", f.ccMin);
  if (f.ccMax) q = q.lte("engine_cc", f.ccMax);
  return q;
}

const MAX_BOOSTED = 4;

type SearchResult = { items: Listing[]; total: number; pages: number; failed?: boolean };

/** Una sola búsqueda por visita aunque la pidan los metadatos y la página. */
export const searchListings = (f: Filters) => searchOnce(JSON.stringify(f));

const searchOnce = cache(async (key: string): Promise<SearchResult> => {
  const f = JSON.parse(key) as Filters;
  return safe<SearchResult>(
    { items: [], total: 0, pages: 0, failed: supabaseConfigured },
    async () => {
      const supabase = await createClient();
      const nowIso = new Date().toISOString();

      // Destacados vigentes que cumplen los filtros: salen primero en la página 1 y no se repiten en el resto.
      const { data: boostedRows } = await applyFilters(supabase.from("listings").select(SELECT), f)
        .gt("boosted_until", nowIso)
        .order("boosted_until", { ascending: false })
        .order("position", ordered)
        .limit(MAX_BOOSTED);
      const boosted = (boostedRows ?? []) as Listing[];

      let q = applyFilters(supabase.from("listings").select(SELECT, { count: "exact" }), f);
      if (boosted.length) q = q.not("id", "in", `(${boosted.map((b) => b.id).join(",")})`);

      switch (f.sort) {
        case "precio_asc":
          q = q.order("price_mxn", { ascending: true });
          break;
        case "precio_desc":
          q = q.order("price_mxn", { ascending: false });
          break;
        case "km_asc":
          q = q.order("mileage_km", { ascending: true });
          break;
        default:
          q = q.order("created_at", { ascending: false });
      }
      const from = (f.page - 1) * site.pageSize;
      const { data, count, error } = await q
        .order("position", ordered)
        .range(from, from + site.pageSize - 1);
      // Página que ya no existe: la base responde con error, pero solo está vacía (se redirige a la 1).
      if (error && f.page > 1) return { items: [], total: 0, pages: 0 };
      if (error) throw error;
      const regular = (data ?? []) as Listing[];
      return {
        items: f.page === 1 ? [...boosted, ...regular] : regular,
        total: (count ?? 0) + boosted.length,
        // Los destacados van aparte en la página 1: no deben sumar una página vacía al final.
        pages: Math.max(1, Math.ceil((count ?? 0) / site.pageSize)),
      };
    },
  );
});

async function fetchLatest(limit = 8, type?: VehicleType): Promise<Listing[] | null> {
  const supabase = createPublicClient();
  const nowIso = new Date().toISOString();
  const base = () => {
    let q = supabase
      .from("listings")
      .select(SELECT)
      .eq("status", "active")
      .gt("expires_at", nowIso);
    if (type) q = q.eq("vehicle_type", type);
    return q;
  };
  // Hasta 2 destacados al principio y el resto por fecha.
  const { data: hot } = await base()
    .gt("boosted_until", nowIso)
    .order("boosted_until", { ascending: false })
    .order("position", ordered)
    .limit(2);
  const boosted = (hot ?? []) as Listing[];
  let rest = base();
  if (boosted.length) rest = rest.not("id", "in", `(${boosted.map((b) => b.id).join(",")})`);
  const { data, error } = await rest
    .order("created_at", { ascending: false })
    .order("position", ordered)
    .limit(limit - boosted.length);
  if (error) throw error;
  return [...boosted, ...((data ?? []) as Listing[])];
}

/** Últimos anuncios (null = la base no respondió): datos públicos, en caché 60 s (la portada no necesita consultar la base en cada visita). */
export const getLatest = cachedPublic("latest-listings", 60, null as Listing[] | null, fetchLatest);

/** Devuelve el anuncio aunque ya no esté activo si el RLS lo permite (dueño/admin). */
export const getListing = cache(async (id: string): Promise<Listing | null> =>
  safe(null, async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("listings")
      .select(SELECT)
      .eq("id", id)
      .order("position", ordered)
      .maybeSingle();
    return (data as Listing | null) ?? null;
  }),
);

export async function getSimilar(
  l: Pick<Listing, "id" | "vehicle_type" | "brand_slug" | "price_mxn">,
  limit = 4,
) {
  return safe([] as Listing[], async () => {
    const supabase = await createClient();
    const base = () =>
      supabase
        .from("listings")
        .select(SELECT)
        .eq("vehicle_type", l.vehicle_type)
        .eq("status", "active")
        .gt("expires_at", new Date().toISOString())
        .neq("id", l.id)
        .order("position", ordered);
    const { data } = await base().eq("brand_slug", l.brand_slug).limit(limit);
    let items = (data ?? []) as Listing[];
    if (items.length < limit) {
      const { data: more } = await base()
        .gte("price_mxn", l.price_mxn * 0.6)
        .lte("price_mxn", l.price_mxn * 1.4)
        .limit(limit * 2);
      const seen = new Set(items.map((i) => i.id));
      items = [...items, ...((more ?? []) as Listing[]).filter((i) => !seen.has(i.id))].slice(
        0,
        limit,
      );
    }
    return items;
  });
}

export async function getFavoriteIds(userId: string | undefined): Promise<Set<string>> {
  if (!userId) return new Set();
  return safe(new Set<string>(), async () => {
    const supabase = await createClient();
    const { data } = await supabase.from("favorites").select("listing_id").eq("user_id", userId);
    return new Set((data ?? []).map((r) => r.listing_id as string));
  });
}

export async function getFavoriteListings(userId: string): Promise<Listing[]> {
  return safe([], async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("favorites")
      .select(`created_at, listings(${SELECT})`)
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    return (data ?? []).flatMap((r) => (r.listings ? [r.listings as unknown as Listing] : []));
  });
}

export async function getMyListings(userId: string): Promise<Listing[]> {
  return safe([], async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("listings")
      .select(SELECT)
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .order("position", ordered);
    return (data ?? []) as Listing[];
  });
}

export async function getPublicProfile(id: string): Promise<PublicProfile | null> {
  return safe(null, async () => {
    const supabase = await createClient();
    const { data } = await supabase.from("public_profiles").select("*").eq("id", id).maybeSingle();
    return (data as PublicProfile | null) ?? null;
  });
}

export async function getSellerListings(userId: string): Promise<Listing[]> {
  return safe([], async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("listings")
      .select(SELECT)
      .eq("user_id", userId)
      .eq("status", "active")
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false })
      .order("position", ordered);
    return (data ?? []) as Listing[];
  });
}

export async function getMedianPrice(
  type: VehicleType,
  brandSlug: string,
  modelSlug: string,
  year: number,
  excludeId?: string,
) {
  return safe<number | null>(null, async () => {
    const supabase = await createClient();
    const { data } = await supabase.rpc("median_price", {
      p_type: type,
      p_brand_slug: brandSlug,
      p_model_slug: modelSlug,
      p_year: year,
      p_exclude: excludeId ?? null,
    });
    return (data as number | null) ?? null;
  });
}

/** Anuncios activos por estado (slug → cantidad), para colorear el mapa de la portada. */
async function fetchStateCounts(): Promise<Record<string, number>> {
  const { data, error } = await createPublicClient()
    .from("listings")
    .select("state")
    .eq("status", "active")
    .gt("expires_at", new Date().toISOString())
    .limit(5000);
  if (error) throw error;
  const counts: Record<string, number> = {};
  for (const r of data) counts[r.state as string] = (counts[r.state as string] ?? 0) + 1;
  return counts;
}

export const getStateCounts = cachedPublic(
  "getStateCounts",
  120,
  {} as Record<string, number>,
  fetchStateCounts,
);

async function fetchTypeCounts() {
  const supabase = createPublicClient();
  const count = async (type: VehicleType) => {
    const { count, error } = await supabase
      .from("listings")
      .select("id", { count: "exact", head: true })
      .eq("vehicle_type", type)
      .eq("status", "active")
      .gt("expires_at", new Date().toISOString());
    if (error) throw error;
    return count ?? 0;
  };
  const [auto, moto] = await Promise.all([count("auto"), count("moto")]);
  return { auto, moto };
}

/** Cuántos autos y motos hay a la venta. */
export const getTypeCounts = cachedPublic(
  "getTypeCounts",
  120,
  { auto: 0, moto: 0 },
  fetchTypeCounts,
);

/** Vista previa de filtros: cuántos resultados hay y cómo se reparten los precios (sin filtrar por precio). */
export async function previewFilters(f: Filters, cap: number, buckets = 28) {
  return safe({ count: 0, histogram: Array<number>(buckets).fill(0) }, async () => {
    const supabase = await createClient();
    const { count } = await applyFilters(
      supabase.from("listings").select("id", { count: "exact", head: true }),
      f,
    );
    const { data } = await applyFilters(supabase.from("listings").select("price_mxn"), f, {
      price: false,
    }).limit(2000);
    const histogram = Array<number>(buckets).fill(0);
    for (const r of (data ?? []) as { price_mxn: number }[]) {
      histogram[Math.min(buckets - 1, Math.floor((r.price_mxn / cap) * buckets))]++;
    }
    return { count: count ?? 0, histogram };
  });
}

export type MarketStats = { active: number; sold: number; sold30d: number };

/** Cifras públicas del mercado: anuncios activos y vendidos (el dueño marca la venta). null = no se pudo saber. */
async function fetchMarketStats(): Promise<MarketStats | null> {
  const { data, error } = await createPublicClient().rpc("market_stats");
  if (error) throw error;
  const d = data as { active: number; sold: number; sold_30d: number };
  return { active: d.active, sold: d.sold, sold30d: d.sold_30d };
}

export const getMarketStats = cachedPublic(
  "getMarketStats",
  120,
  null as MarketStats | null,
  fetchMarketStats,
);
