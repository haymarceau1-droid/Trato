import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { EnvelopeSimple } from "@/components/ui/icons";
import { LinkButton, buttonClass } from "@/components/ui/button";

export const metadata: Metadata = { title: "Contacto", alternates: { canonical: "/contacto" } };

const mail = (subject: string) =>
  `mailto:${brand.contactEmail}?subject=${encodeURIComponent(subject)}`;

const TOPICS = [
  {
    title: "Ayuda con tu cuenta o tu anuncio",
    text: "No puedes entrar, no te llega el código o algo no funciona como esperabas.",
    action: { href: mail("Ayuda con mi cuenta"), label: "Escribir a soporte" },
  },
  {
    title: "Denunciar un anuncio",
    text: "Usa el botón Reportar dentro del propio anuncio: nos llega con todos los datos y es la forma más rápida de que lo revisemos.",
    action: { href: "/consejos", label: "Ver señales de alerta" },
  },
  {
    title: "Vendes como negocio",
    text: "Lotes, agencias y distribuidores: cuéntanos cuántos vehículos manejas y te decimos qué opción te conviene.",
    action: { href: mail("Plan para negocio"), label: "Hablar de un plan" },
  },
] as const;

export default function ContactPage() {
  return (
    <div className="container-page py-8 md:py-12">
      <header className="max-w-3xl">
        <h1 className="title-xl">Contacto</h1>
        <p className="text-muted-foreground mt-4 text-lg">
          Escríbenos y te respondemos en uno o dos días hábiles.
        </p>
        <a
          href={`mailto:${brand.contactEmail}`}
          className={buttonClass({ size: "lg" }, "mt-6 w-full sm:w-auto")}
        >
          <EnvelopeSimple className="size-5" aria-hidden /> {brand.contactEmail}
        </a>
      </header>
      <ul className="border-border divide-border mt-14 divide-y border-y md:mt-20">
        {TOPICS.map((t) => (
          <li
            key={t.title}
            className="grid gap-x-12 gap-y-3 py-8 md:grid-cols-[1fr_1.2fr_auto] md:items-center"
          >
            <h2 className="text-2xl leading-tight md:text-3xl">{t.title}</h2>
            <p className="text-muted-foreground max-w-prose">{t.text}</p>
            <LinkButton href={t.action.href} variant="outline" className="md:min-w-52">
              {t.action.label}
            </LinkButton>
          </li>
        ))}
      </ul>
    </div>
  );
}
