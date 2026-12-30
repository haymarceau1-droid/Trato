import { CaretRight } from "@/components/ui/icons";

/** Preguntas desplegables (portada y precios). */
export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="divide-border border-border divide-y border-y">
      {items.map(([q, a]) => (
        <details key={q} className="group">
          <summary className="hover:text-primary flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg leading-snug font-semibold transition-colors md:text-xl [&::-webkit-details-marker]:hidden">
            {q}
            <CaretRight
              className="text-muted-foreground size-5 shrink-0 rotate-90 transition-transform group-open:-rotate-90"
              aria-hidden
            />
          </summary>
          <p className="text-muted-foreground max-w-prose pb-5 leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}
