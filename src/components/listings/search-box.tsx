"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlass as Search } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { MX_STATES } from "@/lib/constants";
import { buildUrl, parseFilters } from "@/lib/listings/filters-url";
import { Combobox, type ComboItem } from "@/components/ui/combobox";

/** Buscador de la portada: tipo de vehículo, campo con sugerencias y botón. */
export function SearchBox({ className }: { className?: string }) {
  const router = useRouter();
  const [type, setType] = useState<"autos" | "motos">("autos");
  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const [items, setItems] = useState<ComboItem[]>([]);

  // Sugerencias del catálogo mientras escribe (con pausa breve para no pedir en cada tecla).
  useEffect(() => {
    const text = q.trim();
    if (text.length < 2) return;
    const ctl = new AbortController();
    const t = setTimeout(() => {
      fetch(`/api/sugerencias?t=${type}&q=${encodeURIComponent(text)}`, { signal: ctl.signal })
        .then((r) => r.json())
        .then((d: { items: { label: string }[] }) => setItems(d.items))
        .catch(() => {});
    }, 150);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
  }, [q, type]);

  const go = (text: string) =>
    router.push(
      buildUrl({
        ...parseFilters(type === "autos" ? "auto" : "moto"),
        q: text.trim() || undefined,
        state: state || undefined,
      }),
    );

  return (
    <form
      role="search"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        go(q);
      }}
    >
      {/* Una sola barra clara sobre la foto; en móvil se apila. */}
      <div className="theme-light bg-card text-foreground divide-border flex flex-col gap-2 rounded-md p-2 md:flex-row md:items-stretch md:gap-0">
        <Toggle
          label="Tipo de vehículo"
          value={type}
          options={[
            { value: "autos", label: "Autos" },
            { value: "motos", label: "Motos" },
          ]}
          onChange={setType}
          className="md:[&>button]:min-h-12"
        />
        <div className="min-w-0 flex-1">
          <Combobox
            label="Buscar"
            filter={false}
            minChars={2}
            inputMode="search"
            value={q}
            items={items}
            onChange={setQ}
            onSelect={(it) => go(it.label)}
            placeholder={
              type === "autos"
                ? "Marca, modelo o año. Ej. Versa 2019"
                : "Marca o modelo. Ej. Italika FT150"
            }
            className="min-h-14 border-0 bg-transparent px-4 md:text-lg"
          />
        </div>
        <select
          aria-label="Estado"
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="select-caret border-border hidden min-h-14 w-56 border-l bg-transparent pr-10 pl-4 lg:block"
        >
          <option value="">Todo México</option>
          {MX_STATES.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
        <Button type="submit" size="lg" className="min-h-14 md:px-9">
          <Search className="size-5" aria-hidden />
          Buscar
        </Button>
      </div>
    </form>
  );
}
