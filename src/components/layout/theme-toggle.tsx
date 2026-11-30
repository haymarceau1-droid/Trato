"use client";

import { Moon, Sun } from "@/components/ui/icons";
import { applyTheme } from "@/components/account/theme-picker";
import { cn } from "@/lib/utils";

/**
 * Cuadrado para alternar claro ↔ oscuro. El icono se elige solo con CSS (según el tema activo o el del sistema),
 * así no hay parpadeo ni diferencias entre servidor y navegador.
 */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const forced = root.dataset.theme;
    const dark =
      forced === "dark" ||
      (forced !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    applyTheme(dark ? "light" : "dark");
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Cambiar entre modo claro y oscuro"
      title="Modo claro / oscuro"
      className={cn("theme-toggle grid place-items-center rounded-md", className)}
    >
      <Moon className="theme-toggle-moon size-5" aria-hidden />
      <Sun className="theme-toggle-sun size-5" aria-hidden />
    </button>
  );
}
