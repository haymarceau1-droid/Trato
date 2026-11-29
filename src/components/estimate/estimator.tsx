"use client";

import { useState } from "react";
import { Check, Copy } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Segmented } from "@/components/ui/segmented";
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

export function Estimator() {
  const [f, setF] = useState<EstimateInput>(emptyEstimate);
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof EstimateInput>(k: K, v: EstimateInput[K]) =>
    setF((p) => ({ ...p, [k]: v }));
  const ready = canBuildPrompt(f);
  const prompt = ready ? buildEstimatePrompt(f) : "";
  const isAuto = f.type === "auto";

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
    <div className="grid gap-8 lg:grid-cols-[1fr_26rem] lg:items-start">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <Segmented
          label="¿Qué quieres estimar?"
          value={f.type}
          options={[
            { value: "auto", label: "Auto" },
            { value: "moto", label: "Moto" },
          ]}
          onChange={(v) => set("type", v)}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Marca">
            <Input
              value={f.brand}
              onChange={(e) => set("brand", e.target.value)}
              placeholder="Nissan"
            />
          </Field>
          <Field label="Modelo">
            <Input
              value={f.model}
              onChange={(e) => set("model", e.target.value)}
              placeholder="Versa"
            />
          </Field>
          <Field label="Versión (opcional)">
            <Input
              value={f.version}
              onChange={(e) => set("version", e.target.value)}
              placeholder="Advance, 1.6 L"
            />
          </Field>
          <Field label="Año">
            <Input
              inputMode="numeric"
              maxLength={4}
              value={f.year}
              onChange={(e) => set("year", e.target.value.replace(/\D/g, ""))}
              placeholder="2019"
            />
          </Field>
          <Field label="Kilometraje">
            <Input
              inputMode="numeric"
              value={f.km}
              onChange={(e) => set("km", e.target.value.replace(/[^\d]/g, ""))}
              placeholder="85000"
            />
          </Field>
          {isAuto && (
            <Field label="Transmisión (opcional)">
              <Select value={f.transmission} onChange={(e) => set("transmission", e.target.value)}>
                <option value="">Elegir</option>
                {TRANSMISSIONS.map((t) => (
                  <option key={t.value}>{t.label}</option>
                ))}
              </Select>
            </Field>
          )}
          {isAuto && (
            <Field label="Combustible (opcional)">
              <Select value={f.fuel} onChange={(e) => set("fuel", e.target.value)}>
                <option value="">Elegir</option>
                {FUELS.map((t) => (
                  <option key={t.value}>{t.label}</option>
                ))}
              </Select>
            </Field>
          )}
          <Field label="Estado (opcional)">
            <Select value={f.state} onChange={(e) => set("state", e.target.value)}>
              <option value="">Elegir</option>
              {MX_STATES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Ciudad (opcional)">
            <Input value={f.city} onChange={(e) => set("city", e.target.value)} />
          </Field>
        </div>

        <Segmented
          label="Estado mecánico"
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
          label="Dueños anteriores"
          value={f.owners as never}
          options={OWNERS}
          onChange={(v) => set("owners", v)}
        />
        <Segmented
          label="Servicios de mantenimiento"
          value={f.service as never}
          options={YES_NO}
          onChange={(v) => set("service", v)}
        />
        <Segmented
          label="Accidentes o golpes"
          value={f.accidents as never}
          options={ACCIDENTS}
          onChange={(v) => set("accidents", v)}
        />

        <Field label="Factura (opcional)">
          <Select value={f.invoice} onChange={(e) => set("invoice", e.target.value)}>
            <option value="">Elegir</option>
            {INVOICE_TYPES.map((t) => (
              <option key={t.value}>{t.label}</option>
            ))}
          </Select>
        </Field>
        <Field
          label="Algo más que debamos saber (opcional)"
          hint="Extras, modificaciones, llantas nuevas, detalles…"
        >
          <Textarea rows={3} value={f.notes} onChange={(e) => set("notes", e.target.value)} />
        </Field>
      </form>

      <aside className="border-border bg-card space-y-3 rounded-md border p-5 lg:sticky lg:top-28">
        <h2 className="font-display text-2xl">Tu prompt</h2>
        {ready ? (
          <>
            <textarea
              id="prompt-text"
              readOnly
              value={prompt}
              rows={14}
              className="border-border bg-background w-full rounded-sm border p-3 text-sm"
            />
            <Button onClick={copy} className="w-full" size="lg">
              {copied ? (
                <Check className="size-5" aria-hidden />
              ) : (
                <Copy className="size-5" aria-hidden />
              )}
              {copied ? "Prompt copiado" : "Copiar prompt"}
            </Button>
            <p aria-live="polite" className="text-muted-foreground text-xs">
              Pégalo en ChatGPT, Claude, Gemini o la IA que prefieras. La respuesta es una
              orientación, no una valuación oficial.
            </p>
          </>
        ) : (
          <p className="text-muted-foreground text-sm">
            Llena marca, modelo, año y kilometraje y aquí aparecerá tu prompt listo para copiar.
          </p>
        )}
      </aside>
    </div>
  );
}
