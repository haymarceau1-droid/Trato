"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Check, Copy } from "@/components/ui/icons";
import { Button, buttonClass } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Segmented } from "@/components/ui/segmented";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Combobox } from "@/components/ui/combobox";
import { cn } from "@/lib/utils";
import type { CatalogBrand } from "@/types";
import { MX_STATES, TRANSMISSIONS, FUELS, INVOICE_TYPES } from "@/lib/constants";
import {
  buildEstimatePrompt,
  canBuildPrompt,
  emptyEstimate,
  type EstimateInput,
} from "@/lib/estimate-prompt";

const LEVELS = ["Excelente", "Bueno", "Regular", "Necesita reparación"].map((v) => ({
  value: v,
  label: v,
}));
const OWNERS = ["1", "2", "3 o más"].map((v) => ({ value: v, label: v }));
const YES_NO = ["Sí, al corriente", "No del todo", "No lo sé"].map((v) => ({ value: v, label: v }));
const ACCIDENTS = ["Ninguno", "Golpes leves", "Choque importante"].map((v) => ({
  value: v,
  label: v,
}));

const digits = (v: string) => v.replace(/\D/g, "");
/** "85000" → "85,000": se lee de un vistazo mientras se escribe. */
const grouped = (v: string) => (v ? Number(v).toLocaleString("es-MX") : "");

function Block({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="border-border bg-card space-y-5 rounded-md border p-5 md:p-6">
      <div>
        <h2 className="text-2xl leading-tight">{title}</h2>
        {hint && <p className="text-muted-foreground mt-1 text-sm">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

export function Estimator({
  catalog,
}: {
  catalog: { auto: CatalogBrand[]; moto: CatalogBrand[] };
}) {
  const [f, setF] = useState<EstimateInput>(emptyEstimate);
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof EstimateInput>(k: K, v: EstimateInput[K]) =>
    setF((p) => ({ ...p, [k]: v }));
  const ready = canBuildPrompt(f);
  const prompt = ready ? buildEstimatePrompt(f) : "";
  const isAuto = f.type === "auto";

  const brands = catalog[f.type];
  const brandItems = useMemo(
    () =>
      brands.map((b) => ({ label: b.name, icon: <BrandLogo name={b.name} className="size-5" /> })),
    [brands],
  );
  const modelItems = useMemo(
    () =>
      (brands.find((b) => b.name.toLowerCase() === f.brand.trim().toLowerCase())?.models ?? []).map(
        (m) => ({ label: m.name }),
      ),
    [brands, f.brand],
  );
  const required = [
    { label: "Marca", done: Boolean(f.brand.trim()) },
    { label: "Modelo", done: Boolean(f.model.trim()) },
    { label: "Año", done: /^\d{4}$/.test(f.year.trim()) },
    { label: "Kilometraje", done: Boolean(f.km.trim()) },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const t = document.getElementById("prompt-text") as HTMLTextAreaElement | null;
      t?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-10">
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Block title="Tu vehículo" hint="Con estos cuatro datos ya puedes pedir la estimación.">
          <Segmented
            label="¿Qué quieres estimar?"
            value={f.type}
            options={[
              { value: "auto", label: "Auto" },
              { value: "moto", label: "Moto" },
            ]}
            onChange={(v) => setF((p) => ({ ...p, type: v, brand: "", model: "" }))}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Marca">
              <Combobox
                label="Marca"
                value={f.brand}
                items={brandItems}
                onChange={(v) => setF((p) => ({ ...p, brand: v, model: "" }))}
                placeholder={isAuto ? "Ej. Nissan" : "Ej. Italika"}
              />
            </Field>
            <Field label="Modelo">
              <Combobox
                label="Modelo"
                value={f.model}
                items={modelItems}
                max={10}
                onChange={(v) => set("model", v)}
                placeholder={isAuto ? "Ej. Versa" : "Ej. FT150"}
              />
            </Field>
            <Field label="Año">
              <Input
                inputMode="numeric"
                maxLength={4}
                value={f.year}
                onChange={(e) => set("year", digits(e.target.value))}
                placeholder="Ej. 2019"
              />
            </Field>
            <Field label="Kilometraje">
              <Input
                inputMode="numeric"
                maxLength={9}
                value={grouped(f.km)}
                onChange={(e) => set("km", digits(e.target.value))}
                placeholder="Ej. 85,000"
              />
            </Field>
          </div>
        </Block>

        <Block
          title="Cómo está"
          hint="Opcional. Entre más honesto seas, más se acerca el precio a la realidad."
        >
          <Segmented
            label="Mecánica"
            value={f.mechanical as never}
            options={LEVELS}
            onChange={(v) => set("mechanical", v)}
          />
          <Segmented
            label="Carrocería y pintura"
            value={f.body as never}
            options={LEVELS}
            onChange={(v) => set("body", v)}
          />
          <Segmented
            label="Accidentes o golpes"
            value={f.accidents as never}
            options={ACCIDENTS}
            onChange={(v) => set("accidents", v)}
          />
          <Segmented
            label="Servicios de mantenimiento"
            value={f.service as never}
            options={YES_NO}
            onChange={(v) => set("service", v)}
          />
          <Segmented
            label="Dueños anteriores"
            value={f.owners as never}
            options={OWNERS}
            onChange={(v) => set("owners", v)}
          />
        </Block>

        <Block title="Más detalles" hint="Opcional. Ayudan a afinar el rango de precio.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Versión">
              <Input
                value={f.version}
                onChange={(e) => set("version", e.target.value)}
                placeholder="Ej. Advance, 1.6 L"
              />
            </Field>
            {isAuto && (
              <Field label="Transmisión">
                <Select
                  value={f.transmission}
                  onChange={(e) => set("transmission", e.target.value)}
                >
                  <option value="">Elegir</option>
                  {TRANSMISSIONS.map((t) => (
                    <option key={t.value}>{t.label}</option>
                  ))}
                </Select>
              </Field>
            )}
            {isAuto && (
              <Field label="Combustible">
                <Select value={f.fuel} onChange={(e) => set("fuel", e.target.value)}>
                  <option value="">Elegir</option>
                  {FUELS.map((t) => (
                    <option key={t.value}>{t.label}</option>
                  ))}
                </Select>
              </Field>
            )}
            <Field label="Factura">
              <Select value={f.invoice} onChange={(e) => set("invoice", e.target.value)}>
                <option value="">Elegir</option>
                {INVOICE_TYPES.map((t) => (
                  <option key={t.value}>{t.label}</option>
                ))}
              </Select>
            </Field>
            <Field label="Estado de la república">
              <Select value={f.state} onChange={(e) => set("state", e.target.value)}>
                <option value="">Elegir</option>
                {MX_STATES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Ciudad">
              <Input
                value={f.city}
                onChange={(e) => set("city", e.target.value)}
                placeholder="Ej. Monterrey"
              />
            </Field>
          </div>
          <Field label="Algo más que debamos saber">
            <Textarea
              rows={3}
              className="min-h-24"
              value={f.notes}
              onChange={(e) => set("notes", e.target.value)}
              placeholder="Extras, modificaciones, llantas nuevas, detalles…"
            />
          </Field>
        </Block>
      </form>

      <aside
        className="border-border bg-card space-y-4 rounded-md border p-5 md:p-6 lg:sticky lg:top-28"
        aria-labelledby="texto-ia"
      >
        <h2 id="texto-ia" className="text-2xl leading-tight">
          Tu texto para la IA
        </h2>
        {ready ? (
          <>
            <textarea
              id="prompt-text"
              aria-label="Texto listo para copiar"
              readOnly
              value={prompt}
              rows={11}
              className="border-border bg-background w-full resize-none rounded-sm border p-3 text-sm leading-relaxed"
            />
            <Button onClick={copy} className="w-full" size="lg">
              {copied ? (
                <Check className="size-5" aria-hidden />
              ) : (
                <Copy className="size-5" aria-hidden />
              )}
              {copied ? "Texto copiado" : "Copiar texto"}
            </Button>
            <a
              href="https://chatgpt.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass({ variant: "outline", size: "lg" }, "w-full")}
            >
              Abrir ChatGPT
            </a>
            <p aria-live="polite" className="text-muted-foreground text-xs">
              También sirve en Claude, Gemini o la IA que prefieras. La respuesta es una
              orientación, no una valuación oficial.
            </p>
          </>
        ) : (
          <>
            <p className="text-muted-foreground text-sm">
              Se arma solo en cuanto completes estos datos:
            </p>
            <ul className="space-y-2.5">
              {required.map((r) => (
                <li key={r.label} className="flex items-center gap-3 text-sm font-medium">
                  <span
                    aria-hidden
                    className={cn(
                      "grid size-5 place-items-center rounded-full border",
                      r.done ? "border-success bg-success text-background" : "border-border",
                    )}
                  >
                    {r.done && <Check weight="bold" className="size-3" />}
                  </span>
                  <span className={r.done ? "text-muted-foreground" : undefined}>{r.label}</span>
                  <span className="sr-only">{r.done ? "listo" : "falta"}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>

      {/* Móvil: en cuanto hay lo mínimo se puede copiar sin bajar hasta el final. */}
      {ready && (
        <div className="sticky-actions border-border bg-card fixed inset-x-0 bottom-14 z-30 flex items-center gap-3 border-t px-4 py-2 md:bottom-0 lg:hidden">
          <p className="min-w-0 flex-1 text-sm leading-tight font-semibold">
            Tu texto está listo
            <span className="text-muted-foreground block truncate font-normal">
              Mejora con cada dato que agregues
            </span>
          </p>
          <Button onClick={copy}>
            {copied ? (
              <Check className="size-4" aria-hidden />
            ) : (
              <Copy className="size-4" aria-hidden />
            )}
            {copied ? "Copiado" : "Copiar"}
          </Button>
        </div>
      )}
    </div>
  );
}
