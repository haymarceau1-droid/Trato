import { cn } from "@/lib/utils";

/** Columnas según cuántas opciones hay: así ninguna queda sola y estirada en la última fila. */
const COLS: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-2 sm:grid-cols-4",
};

/** Selector de una opción con botones grandes (mejor que un <select> en móvil para 2–4 opciones). */
export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  error,
}: {
  label: string;
  value: T | undefined;
  options: readonly { value: T; label: string }[];
  onChange: (v: T) => void;
  error?: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="space-y-2">
      <p className="text-sm font-medium">{label}</p>
      <div className={cn("grid gap-2", COLS[options.length] ?? "grid-cols-2 sm:grid-cols-3")}>
        {options.map((o) => {
          const on = value === o.value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o.value)}
              className={cn(
                "min-h-11 rounded-sm border px-2 py-2 text-sm leading-tight font-semibold transition-colors",
                on
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card hover:border-foreground",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="text-danger text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
