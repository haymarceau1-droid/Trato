import type { ReactNode } from "react";
import { CarProfile } from "@/components/ui/icons";

export const EmptyState = ({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children?: ReactNode;
}) => (
  <div className="border-border bg-card flex flex-col items-center gap-3 rounded-md border px-6 py-14 text-center">
    <CarProfile className="text-muted-foreground size-12" aria-hidden />
    <p className="font-display text-2xl leading-tight">{title}</p>
    {hint && <p className="text-muted-foreground max-w-md">{hint}</p>}
    {children && <div className="mt-2">{children}</div>}
  </div>
);
