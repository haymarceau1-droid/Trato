"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlass as Search } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { Combobox, type ComboItem } from "@/components/ui/combobox";

/** Buscador de la portada: tipo de vehículo, campo con sugerencias y botón. */
export function SearchBox({ className }: { className?: string }) {
  const router = useRouter();
  const [type, setType] = useState<"autos" | "motos">("autos");
  const [q, setQ] = useState("");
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
    router.push(text.trim() ? `/${type}?q=${encodeURIComponent(text.trim())}` : `/${type}`);

  return (
    <form
      role="search"
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        go(q);
      }}
    >
      <div className="border-border bg-card text-foreground space-y-3 rounded-md border p-3 shadow-xl sm:p-4">
        <Toggle
          label="Tipo de vehículo"
          value={type}
          options={[
            { value: "autos", label: "Autos" },
            { value: "motos", label: "Motos" },
          ]}
          onChange={setType}
        />
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="border-border bg-background focus-within:border-foreground min-w-0 flex-1 rounded-sm border transition-colors">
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
              className="min-h-14 border-0 bg-transparent px-4"
            />
          </div>
          <Button type="submit" size="lg" className="min-h-14 px-8">
            <Search className="size-5" aria-hidden />
            Buscar
          </Button>
        </div>
      </div>
    </form>
  );
}
