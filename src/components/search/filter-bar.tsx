"use client";

import { useState, type ReactNode } from "react";
import { SlidersHorizontal } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { countActiveFilters, type Filters } from "@/lib/listings/filters-url";
import type { CatalogBrand } from "@/types";
import dynamic from "next/dynamic";

// La ventana de filtros (histograma, rango de precio…) se descarga al primer uso.
const loadDialog = () => import("./filter-dialog").then((m) => m.FilterDialog);
const FilterDialog = dynamic(loadDialog);
import { SearchPill } from "./search-pill";
import { SortSelect } from "./sort-select";

/**
 * Buscador a la Airbnb: barra con tres tramos y atajos por categoría en escritorio; en móvil, una
 * barra fija con "Filtros" (abre la ventana con todo y contador en vivo) y el orden.
 */
export function FilterBar({
  filters,
  brands,
  children,
}: {
  filters: Filters;
  brands: CatalogBrand[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const openDialog = () => {
    setEverOpened(true);
    setOpen(true);
  };
  const active = countActiveFilters(filters);

  return (
    <>
      <SearchPill filters={filters} brands={brands} />

      {/* Móvil: filtrar y ordenar siempre a la mano mientras se recorre la lista. */}
      <div className="bg-background/95 sticky top-19 z-30 -mx-4 grid grid-cols-2 gap-2 px-4 py-2 backdrop-blur md:hidden">
        <Button
          variant="outline"
          size="lg"
          onClick={openDialog}
          onPointerEnter={() => void loadDialog()}
          onFocus={() => void loadDialog()}
        >
          <SlidersHorizontal className="size-4" aria-hidden /> Filtros
          {active > 0 && (
            <span className="bg-primary text-primary-foreground grid size-5 place-items-center rounded-sm text-xs">
              {active}
            </span>
          )}
        </Button>
        <SortSelect filters={filters} />
      </div>

      <div className="hidden items-start gap-3 md:flex">
        <div className="min-w-0 flex-1">{children}</div>
        <Button
          variant="outline"
          onClick={openDialog}
          onPointerEnter={() => void loadDialog()}
          onFocus={() => void loadDialog()}
          className="shrink-0"
        >
          <SlidersHorizontal className="size-4" aria-hidden /> Filtros
          {active > 0 && (
            <span className="bg-primary text-primary-foreground grid size-5 place-items-center rounded-sm text-xs">
              {active}
            </span>
          )}
        </Button>
      </div>

      {everOpened && (
        <FilterDialog
          open={open}
          onClose={() => setOpen(false)}
          filters={filters}
          brands={brands}
        />
      )}
    </>
  );
}
