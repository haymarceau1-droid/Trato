import { describe, expect, it } from "vitest";
import { buildEstimatePrompt, canBuildPrompt, emptyEstimate } from "@/lib/estimate-prompt";

const base = { ...emptyEstimate, brand: "Nissan", model: "Versa", year: "2019", km: "85000" };

describe("estimate prompt", () => {
  it("requiere marca, modelo, año y kilometraje", () => {
    expect(canBuildPrompt(emptyEstimate)).toBe(false);
    expect(canBuildPrompt({ ...base, year: "19" })).toBe(false);
    expect(canBuildPrompt(base)).toBe(true);
  });

  it("incluye solo los datos llenados", () => {
    const p = buildEstimatePrompt({ ...base, state: "jalisco", city: "Guadalajara" });
    expect(p).toContain("- Marca: Nissan");
    expect(p).toContain("- Ubicación: Guadalajara, Jalisco");
    expect(p).not.toContain("Factura");
    expect(p).toContain("MXN");
  });
});
