import { MARK, WORDMARK, markBody, wordmarkBody } from "@/lib/logo-art";
import { cn } from "@/lib/utils";

const inks = { ink: "currentColor", wheel: "var(--primary)" };

/** Logotipo completo; toma el color del texto. La altura se fija con className (p. ej. "h-6"). */
export const Wordmark = ({ className }: { className?: string }) => (
  <svg
    viewBox={WORDMARK.viewBox}
    className={cn("w-auto", className)}
    aria-hidden
    dangerouslySetInnerHTML={{ __html: wordmarkBody(inks) }}
  />
);

/** Solo la «ro»: salpicadera y rueda. Para espacios pequeños. */
export const Mark = ({ className }: { className?: string }) => (
  <svg
    viewBox={MARK.viewBox}
    className={cn("w-auto", className)}
    aria-hidden
    dangerouslySetInnerHTML={{ __html: markBody(inks) }}
  />
);
