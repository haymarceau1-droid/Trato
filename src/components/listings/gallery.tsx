"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import {
  CaretLeft as ChevronLeft,
  CaretRight as ChevronRight,
  ArrowsOut as Maximize2,
  X,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function Gallery({ photos, title }: { photos: string[]; title: string }) {
  const [emblaRef, embla] = useEmblaCarousel({ loop: photos.length > 1 });
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const start = useRef(0);
  const openAt = (i: number) => {
    start.current = i;
    setFull(true);
  };

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setIndex(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    return () => void embla.off("select", onSelect);
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.reInit();
    // Desde el mosaico se abre directo en la foto elegida.
    if (full) embla.scrollTo(start.current, true);
  }, [full, embla]);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFull(false);
      if (e.key === "ArrowLeft") embla?.scrollPrev();
      if (e.key === "ArrowRight") embla?.scrollNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [full, embla]);

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  if (!photos.length) return <div className="bg-muted aspect-[4/3] rounded-md" />;

  return (
    <div className="space-y-2">
      {!full && <Mosaic photos={photos} title={title} onOpen={openAt} />}
      <div
        className={cn(
          full
            ? "fixed inset-0 z-50 flex flex-col justify-center bg-black"
            : "relative -mx-4 md:hidden",
        )}
        {...(full ? { role: "dialog", "aria-modal": true, "aria-label": "Galería de fotos" } : {})}
      >
        <div ref={emblaRef} className={cn("overflow-hidden", !full && "rounded-none")}>
          <div className="flex">
            {photos.map((src, i) => (
              <div
                key={src}
                className={cn(
                  "relative min-w-0 flex-[0_0_100%]",
                  full ? "h-[80dvh]" : "bg-muted aspect-[4/3]",
                )}
              >
                <Image
                  src={src}
                  alt={`${title} — foto ${i + 1} de ${photos.length}`}
                  fill
                  priority={i === 0}
                  sizes={full ? "100vw" : "(min-width: 1024px) 60vw, 100vw"}
                  className={full ? "object-contain" : "cursor-zoom-in object-cover"}
                  onClick={() => openAt(i)}
                />
              </div>
            ))}
          </div>
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 place-items-center rounded-sm bg-black/50 text-white transition-colors hover:bg-black/75 max-md:hidden"
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Foto siguiente"
              className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-sm bg-black/50 text-white transition-colors hover:bg-black/75 max-md:hidden"
            >
              <ChevronRight />
            </button>
          </>
        )}
        <span
          className="absolute bottom-3 left-3 rounded-sm bg-black/60 px-3 py-1 text-xs font-semibold text-white"
          aria-live="polite"
        >
          {index + 1} / {photos.length}
        </span>
        {full ? (
          <button
            type="button"
            onClick={() => setFull(false)}
            aria-label="Cerrar galería"
            className="absolute top-3 right-3 grid size-11 place-items-center rounded-sm bg-black/60 text-white"
          >
            <X />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => openAt(index)}
            aria-label="Ver en pantalla completa"
            className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-sm bg-black/60 text-white"
          >
            <Maximize2 className="size-5" />
          </button>
        )}
      </div>
      {!full && photos.length > 1 && (
        <ul className="no-scrollbar flex gap-2 overflow-x-auto md:hidden" aria-label="Miniaturas">
          {photos.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => embla?.scrollTo(i)}
                aria-label={`Ver foto ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative block h-14 w-[4.5rem] overflow-hidden rounded-sm border-2 sm:h-16 sm:w-24",
                  i === index
                    ? "border-primary"
                    : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <Image src={src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Escritorio: una foto grande y hasta cuatro al lado; cualquiera abre la galería completa. */
function Mosaic({
  photos,
  title,
  onOpen,
}: {
  photos: string[];
  title: string;
  onOpen: (i: number) => void;
}) {
  const shown = photos.slice(0, photos.length >= 5 ? 5 : photos.length >= 3 ? 3 : photos.length);
  const n = shown.length;
  return (
    <div className="relative hidden md:block">
      <div
        className={cn(
          "grid h-[clamp(24rem,44vw,36rem)] gap-1.5 overflow-hidden rounded-md",
          n === 5 && "grid-cols-4 grid-rows-2",
          n === 3 && "grid-cols-3 grid-rows-2",
          n === 2 && "grid-cols-2",
        )}
      >
        {shown.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => onOpen(i)}
            aria-label={`Ampliar foto ${i + 1} de ${photos.length}`}
            className={cn(
              "bg-muted group relative cursor-zoom-in overflow-hidden focus-visible:z-10",
              i === 0 && n >= 3 && "col-span-2 row-span-2",
            )}
          >
            <Image
              src={src}
              alt={`${title} — foto ${i + 1} de ${photos.length}`}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 1280px) 620px, 50vw" : "25vw"}
              className="object-cover transition-opacity group-hover:opacity-85"
            />
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onOpen(0)}
        className="theme-light bg-card text-foreground absolute right-4 bottom-4 inline-flex min-h-11 items-center gap-2 rounded-sm px-4 text-sm font-semibold"
      >
        <Maximize2 className="size-4" aria-hidden />
        {photos.length === 1 ? "Ver la foto" : `Ver las ${photos.length} fotos`}
      </button>
    </div>
  );
}
