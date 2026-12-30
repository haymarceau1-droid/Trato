import type { ReactNode } from "react";

export interface GuideStep {
  id: string;
  title: string;
  body: ReactNode;
}

/** Guía por pasos: índice fijo a la izquierda en escritorio y pasos numerados fáciles de recorrer. */
export function Guide({
  title,
  intro,
  steps,
  aside,
  children,
}: {
  title: string;
  intro: string;
  steps: GuideStep[];
  /** Se muestra bajo el índice en escritorio y antes de los pasos en móvil. */
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <article className="container-page py-8 md:py-12">
      <header className="max-w-3xl">
        <h1 className="text-4xl leading-[1.05] md:text-5xl">{title}</h1>
        <p className="text-muted-foreground mt-4 text-lg">{intro}</p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
        <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <nav aria-label="En esta guía" className="hidden lg:block">
            <ol className="border-border border-l">
              {steps.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-muted-foreground hover:border-primary hover:text-foreground -ml-px flex min-h-11 items-center border-l border-transparent py-1.5 pl-4 text-sm leading-snug font-medium transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {aside}
        </div>

        <div>
          <ol className="divide-border border-border divide-y border-y">
            {steps.map((s, i) => (
              <li key={s.id} id={s.id} className="flex gap-5 py-7 md:gap-8 md:py-9">
                <span
                  aria-hidden
                  className="font-display text-primary w-7 shrink-0 text-3xl leading-none md:w-10 md:text-5xl"
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-2xl leading-tight">{s.title}</h2>
                  <div className="text-muted-foreground [&_strong]:text-foreground mt-3 max-w-prose space-y-3 leading-relaxed [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4 [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
                    {s.body}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </article>
  );
}
