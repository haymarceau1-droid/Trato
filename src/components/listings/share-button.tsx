"use client";

import { useState } from "react";
import { Check, ShareNetwork as Share2 } from "@/components/ui/icons";
import { Button, buttonClass } from "@/components/ui/button";
import { FacebookIcon } from "@/components/ui/facebook-icon";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="outline"
      onClick={async () => {
        const url = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title, url });
          } catch {
            /* cancelado por el usuario */
          }
          return;
        }
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? (
        <Check className="size-4" aria-hidden />
      ) : (
        <Share2 className="size-4" aria-hidden />
      )}
      {copied ? "Enlace copiado" : "Compartir"}
    </Button>
  );
}

/** Compartir la ficha en WhatsApp y Facebook (enlaces normales, sin scripts de terceros). */
export function ShareLinks({ title, url }: { title: string; url: string }) {
  const wa = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
  const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass({ variant: "whatsapp" })}
      >
        <WhatsAppIcon className="size-5 shrink-0" />
        Compartir en WhatsApp
      </a>
      <a
        href={fb}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass({ variant: "outline" })}
      >
        <FacebookIcon className="size-5 shrink-0" />
        Compartir en Facebook
      </a>
    </>
  );
}
