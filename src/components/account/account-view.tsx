import Link from "next/link";
import { signOut } from "@/actions/account";
import { AvatarUploader } from "@/components/account/avatar-uploader";
import { DataControls } from "@/components/account/data-controls";
import { FacebookForm, PhoneForm, ProfileForm } from "@/components/account/profile-form";
import { ThemePicker } from "@/components/account/theme-picker";
import { VerifiedBadge } from "@/components/trust/verified-badge";
import { Button, buttonClass } from "@/components/ui/button";
import { CaretRight } from "@/components/ui/icons";
import { brand } from "@/config/brand";
import { stateName } from "@/lib/constants";
import type { OwnProfile } from "@/types";

const since = (iso: string) =>
  new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric" }).format(new Date(iso));

function Card({
  id,
  title,
  hint,
  children,
}: {
  id: string;
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="border-border bg-card scroll-mt-28 rounded-md border p-5 md:p-7"
      aria-labelledby={`${id}-t`}
    >
      <h2 id={`${id}-t`} className="text-2xl">
        {title}
      </h2>
      {hint && <p className="text-muted-foreground mt-1">{hint}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

export interface AccountStats {
  active: number;
  sold: number;
  views: number;
  favorites: number;
}

/** Solo presentación: la página carga los datos y aquí se pintan. */
export function AccountView({
  userId,
  email,
  profile: p,
  stats,
}: {
  userId: string;
  email: string | null;
  profile: OwnProfile;
  stats: AccountStats;
}) {
  const checklist = [
    { done: p.display_name.trim().length >= 2, text: "Escribe tu nombre", href: "#datos" },
    { done: Boolean(p.state && p.city), text: "Agrega tu estado y ciudad", href: "#datos" },
    { done: Boolean(p.phone), text: "Agrega tu WhatsApp", href: "#contacto" },
    { done: p.phone_verified, text: "Verifica tu celular", href: "#contacto" },
    { done: Boolean(p.facebook), text: "Agrega tu Facebook (opcional)", href: "#contacto" },
  ];
  const pct = Math.round((checklist.filter((c) => c.done).length / checklist.length) * 100);

  const pending = checklist.filter((c) => !c.done);

  return (
    <div className="container-page py-6 md:py-10">
      <div className="grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
        <aside className="space-y-4 lg:sticky lg:top-28">
          <div className="border-border bg-card rounded-md border p-5">
            <div className="flex items-center gap-4">
              <span className="bg-foreground text-background font-display grid size-16 shrink-0 place-items-center overflow-hidden rounded-md text-3xl">
                {p.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.avatar_url}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                ) : (
                  p.display_name.charAt(0).toUpperCase()
                )}
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-2xl leading-tight">{p.display_name}</h1>
                <p className="text-muted-foreground text-sm">
                  En {brand.name} desde {since(p.created_at)}
                </p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              {p.phone_verified && <VerifiedBadge />}
              {(p.city || p.state) && (
                <span className="text-muted-foreground">
                  {[p.city, p.state ? stateName(p.state) : null].filter(Boolean).join(", ")}
                </span>
              )}
            </div>
            <div className="mt-4 flex gap-2">
              <Link href={`/vendedor/${userId}`} className={buttonClass({ variant: "outline" })}>
                Ver mi perfil público
              </Link>
            </div>
          </div>

          <ul className="border-border bg-border grid grid-cols-2 gap-px overflow-hidden rounded-md border">
            {(
              [
                ["Anuncios activos", stats.active, "/mis-anuncios"],
                ["Vendidos", stats.sold, "/mis-anuncios"],
                ["Visitas totales", stats.views, "/mis-anuncios"],
                ["Favoritos", stats.favorites, "/favoritos"],
              ] as const
            ).map(([k, n, href]) => (
              <li key={k}>
                <Link href={href} className="bg-card hover:bg-muted block p-4 transition-colors">
                  <span className="font-display block text-3xl leading-none">
                    {n.toLocaleString("es-MX")}
                  </span>
                  <span className="text-muted-foreground mt-1 block text-sm">{k}</span>
                </Link>
              </li>
            ))}
          </ul>

          {pending.length > 0 && (
            <div className="border-border bg-card rounded-md border p-5">
              <div className="flex items-baseline justify-between">
                <h2 className="text-xl">Completa tu perfil</h2>
                <p className="text-muted-foreground text-sm font-semibold">{pct}%</p>
              </div>
              <div
                role="meter"
                aria-label="Perfil completo"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                className="bg-muted mt-3 h-2 overflow-hidden rounded-full"
              >
                <div className="bg-success h-full rounded-full" style={{ width: `${pct}%` }} />
              </div>
              <ul className="mt-3 text-sm">
                {pending.map((c) => (
                  <li key={c.text}>
                    <a
                      href={c.href}
                      className="hover:text-primary flex min-h-11 items-center justify-between gap-3 font-medium transition-colors"
                    >
                      {c.text}
                      <CaretRight className="text-muted-foreground size-4 shrink-0" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-2 text-sm">
                Un perfil completo da más confianza a quien te va a comprar.
              </p>
            </div>
          )}
        </aside>

        <div className="min-w-0 space-y-6">
          <nav
            aria-label="Secciones del perfil"
            className="no-scrollbar bg-background/90 sticky top-20 z-20 -mx-4 flex gap-2 overflow-x-auto px-4 py-2 backdrop-blur md:top-22 lg:mx-0 lg:px-0"
          >
            {[
              ["#datos", "Datos"],
              ["#contacto", "Contacto"],
              ["#apariencia", "Apariencia"],
              ["#acceso", "Acceso"],
              ["#tus-datos", "Privacidad"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="border-border bg-card hover:border-foreground inline-flex min-h-11 shrink-0 items-center rounded-sm border px-4 text-sm font-semibold"
              >
                {label}
              </a>
            ))}
          </nav>
          <Card
            id="datos"
            title="Datos públicos"
            hint="Es lo que ven los compradores en tu perfil y tus anuncios."
          >
            <AvatarUploader userId={userId} name={p.display_name} avatarUrl={p.avatar_url} />
            <hr className="border-border" />
            <ProfileForm initial={{ display_name: p.display_name, state: p.state, city: p.city }} />
          </Card>

          <Card
            id="contacto"
            title="Contacto"
            hint="Solo lo ve quien inicia sesión y quiere contactarte desde tu anuncio; nunca se publica."
          >
            {p.phone_verified ? (
              <VerifiedBadge />
            ) : (
              <div className="bg-muted flex flex-col gap-4 rounded-md p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm">
                  <p className="font-semibold">Verifica tu celular</p>
                  <p className="text-muted-foreground mt-1">
                    Entra con tu número y el código que te llega por SMS. Es gratis y tus anuncios
                    muestran el distintivo “Teléfono verificado”.
                  </p>
                </div>
                <Link
                  href="/acceder?next=/cuenta"
                  className={buttonClass({ variant: "outline" }, "shrink-0")}
                >
                  Verificar
                </Link>
              </div>
            )}
            <PhoneForm initial={p.phone} />
            <hr className="border-border" />
            <FacebookForm initial={p.facebook} />
          </Card>

          <Card
            id="apariencia"
            title="Apariencia"
            hint="Elige cómo se ve el sitio. “Sistema” sigue el modo claro u oscuro de tu dispositivo."
          >
            <ThemePicker />
          </Card>

          <Card id="acceso" title="Acceso a tu cuenta">
            {email && (
              <p className="text-sm">
                Correo de acceso: <strong>{email}</strong>
              </p>
            )}
            <form action={signOut}>
              <Button type="submit" variant="outline">
                Cerrar sesión
              </Button>
            </form>
          </Card>

          <Card id="tus-datos" title="Tus datos y privacidad">
            <DataControls />
          </Card>
        </div>
      </div>
    </div>
  );
}
