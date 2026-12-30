"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  PencilSimple as Pencil,
  Pause,
  Play,
  ArrowsClockwise as RefreshCw,
  Tag,
  Trash as Trash2,
} from "@/components/ui/icons";
import { deleteListing, renewListing, setListingStatus } from "@/actions/listings";
import type { Listing } from "@/types";
import { formatPrice } from "@/lib/format";
import { coverOf, photoUrl } from "@/lib/listings/photos";
import { listingPath } from "@/lib/listings/slug";
import { Badge } from "@/components/ui/badge";
import { isBoosted } from "@/lib/listings/boost";
import { Button, buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STATUS = {
  active: { label: "Activo", tone: "green" },
  paused: { label: "En pausa", tone: "amber" },
  sold: { label: "Vendido", tone: "gray" },
  expired: { label: "Vencido", tone: "red" },
  removed: { label: "Retirado", tone: "red" },
} as const;

export function MyListingRow({ listing: l }: { listing: Listing }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [now] = useState(() => Date.now());
  const cover = coverOf(l);
  const days = Math.ceil((new Date(l.expires_at).getTime() - now) / 86_400_000);
  // La base lo marca vencido una vez al día; aquí se muestra en cuanto deja de verse.
  const status = l.status === "active" && days <= 0 ? "expired" : l.status;
  const st = STATUS[status];

  const run = (fn: () => Promise<{ ok: boolean; error?: string }>) =>
    start(async () => {
      setError(null);
      const res = await fn();
      if (!res.ok)
        setError(
          res.error ?? "No pudimos hacerlo ahora. Tu anuncio sigue igual; intenta de nuevo.",
        );
      else router.refresh();
    });

  const soon = status === "active" && days <= 10;

  return (
    <li className="border-border bg-card rounded-md border p-4">
      <div className="flex gap-4">
        <Link
          href={listingPath(l)}
          tabIndex={-1}
          aria-hidden
          className="bg-muted relative aspect-square w-24 shrink-0 self-start overflow-hidden rounded-sm sm:aspect-[4/3] sm:w-44"
        >
          {cover && (
            <Image
              src={photoUrl(cover)}
              alt=""
              fill
              sizes="(min-width: 640px) 176px, 96px"
              className={cn("object-cover", status !== "active" && "opacity-60 grayscale")}
            />
          )}
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={st.tone}>{st.label}</Badge>
            {l.needs_review && <Badge tone="amber">En revisión</Badge>}
            {isBoosted(l) && (
              <Badge>
                Destacado hasta{" "}
                {new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short" }).format(
                  new Date(l.boosted_until!),
                )}
              </Badge>
            )}
          </div>
          <Link
            href={listingPath(l)}
            className="mt-2 line-clamp-2 leading-snug font-semibold underline-offset-4 hover:underline"
          >
            {l.title}
          </Link>
          <p className="font-display mt-0.5 text-xl">{formatPrice(l.price_mxn)}</p>
          <p className="text-muted-foreground mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="size-4" aria-hidden /> {l.views_count}{" "}
              {l.views_count === 1 ? "visita" : "visitas"}
            </span>
            {(status === "active" || status === "paused") && days > 0 && (
              <span className={cn(soon && "text-warning font-semibold")}>
                {days === 1 ? "Vence mañana" : `Vence en ${days} días`}
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="border-border mt-4 grid grid-cols-2 gap-2 border-t pt-4 sm:flex sm:flex-wrap [&>*:last-child:nth-child(odd)]:col-span-2">
        {status !== "removed" && (
          <Link
            href={`/mis-anuncios/${l.id}/editar`}
            className={buttonClass({ variant: "outline" })}
          >
            <Pencil className="size-4" aria-hidden /> Editar
          </Link>
        )}
        {(status === "active" || status === "paused") && (
          <Button
            variant="outline"
            disabled={pending}
            onClick={() => run(() => setListingStatus(l.id, "sold"))}
          >
            <Tag className="size-4" aria-hidden /> Ya lo vendí
          </Button>
        )}
        {status === "active" && (
          <Button
            variant="outline"
            disabled={pending}
            onClick={() => run(() => setListingStatus(l.id, "paused"))}
          >
            <Pause className="size-4" aria-hidden /> Pausar
          </Button>
        )}
        {status === "paused" && !l.needs_review && (
          <Button disabled={pending} onClick={() => run(() => setListingStatus(l.id, "active"))}>
            <Play className="size-4" aria-hidden /> Reactivar
          </Button>
        )}
        {(status === "active" || status === "expired" || status === "paused") && (
          <Button
            // Renovar solo destaca cuando de verdad hace falta.
            variant={soon || status === "expired" ? "primary" : "outline"}
            disabled={pending}
            onClick={() => run(() => renewListing(l.id))}
          >
            <RefreshCw className="size-4" aria-hidden /> Renovar
          </Button>
        )}
        {!confirming && (
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-danger sm:ml-auto"
            disabled={pending}
            onClick={() => setConfirming(true)}
          >
            <Trash2 className="size-4" aria-hidden /> Eliminar
          </Button>
        )}
      </div>

      {confirming && (
        <div
          role="group"
          aria-label="Confirmar eliminación"
          className="bg-muted mt-3 flex flex-col gap-3 rounded-sm p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm">
            <strong>¿Eliminar este anuncio?</strong> Se borran también sus fotos y no se puede
            deshacer.
          </p>
          <div className="flex shrink-0 gap-2">
            <Button
              variant="outline"
              className="flex-1"
              autoFocus
              disabled={pending}
              onClick={() => setConfirming(false)}
            >
              Conservar
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              disabled={pending}
              onClick={() => run(() => deleteListing(l.id))}
            >
              {pending ? "Eliminando…" : "Eliminar"}
            </Button>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="text-danger mt-3 text-sm">
          {error}
        </p>
      )}
    </li>
  );
}
