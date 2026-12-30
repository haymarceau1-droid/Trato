import Link from "next/link";
import { brand } from "@/config/brand";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/utils";

/** Logotipo con enlace al inicio. Siempre va sobre fondo oscuro (menú y pie). */
export const Logo = ({ className }: { className?: string }) => (
  <Link
    href="/"
    className={cn("inline-flex min-h-11 items-center text-white", className)}
    aria-label={`${brand.name} — inicio`}
  >
    <Wordmark className="h-[1.35rem] md:h-6" />
  </Link>
);
