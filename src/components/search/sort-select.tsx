"use client";

import { useRouter } from "next/navigation";
import { SORTS } from "@/lib/constants";
import { buildUrl, type Filters } from "@/lib/listings/filters-url";
import { Select } from "@/components/ui/field";
import { cn } from "@/lib/utils";

export function SortSelect({ filters, className }: { filters: Filters; className?: string }) {
  const router = useRouter();
  return (
    <label className={cn("flex items-center gap-3 text-sm", className)}>
      <span className="text-muted-foreground sr-only shrink-0 md:not-sr-only">Ordenar por</span>
      <Select
        className="w-full font-semibold md:min-h-11 md:w-auto md:text-sm"
        value={filters.sort}
        onChange={(e) =>
          router.push(buildUrl({ ...filters, sort: e.target.value as Filters["sort"], page: 1 }))
        }
      >
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </Select>
    </label>
  );
}
