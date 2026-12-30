"use client";

import { useOptimistic, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Heart } from "@/components/ui/icons";
import { toggleFavorite } from "@/actions/favorites";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  listingId,
  initial,
  className,
}: {
  listingId: string;
  initial: boolean;
  className?: string;
}) {
  const router = useRouter();
  const path = usePathname();
  const [, start] = useTransition();
  const [fav, setFav] = useOptimistic(initial, (_, next: boolean) => next);

  return (
    <button
      type="button"
      aria-pressed={fav}
      aria-label={fav ? "Quitar de favoritos" : "Guardar en favoritos"}
      onClick={() =>
        start(async () => {
          setFav(!fav);
          const res = await toggleFavorite(listingId);
          if (!res.ok) router.push(`/acceder?next=${encodeURIComponent(path)}`);
        })
      }
      className={cn("group/fav grid size-11 place-items-center rounded-sm", className)}
    >
      <span className="bg-card group-hover/fav:bg-muted grid size-9 place-items-center rounded-sm transition-[background-color,scale] group-active/fav:scale-90">
        <Heart
          weight={fav ? "fill" : "bold"}
          className={cn("size-5", fav ? "text-primary" : "text-foreground")}
          aria-hidden
        />
      </span>
    </button>
  );
}
