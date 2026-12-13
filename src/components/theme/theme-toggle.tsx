"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme/theme-provider";
import type { LgSegmentedElement } from "@/types/liquid-glass";
import { cn } from "@/lib/utils/cn";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const sliderRef = useRef<LgSegmentedElement | null>(null);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    // evita sombrear ou chamar o setter antes do elemento conectar
    const sincronizar = () => {
      el.setAttribute("value", resolvedTheme);
      if (Object.prototype.hasOwnProperty.call(el, "value")) {
        Reflect.deleteProperty(el, "value");
      }
      if (el.isConnected) {
        el.value = resolvedTheme;
      }
    };

    if (
      typeof customElements !== "undefined" &&
      customElements.get("lg-segmented")
    ) {
      sincronizar();
      return;
    }

    el.setAttribute("value", resolvedTheme);

    let cancelado = false;
    if (typeof customElements !== "undefined") {
      void customElements.whenDefined("lg-segmented").then(() => {
        if (!cancelado) sincronizar();
      });
    }

    return () => {
      cancelado = true;
    };
  }, [resolvedTheme]);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const aoTrocar = (evento: Event) => {
      if (!(evento instanceof CustomEvent)) return;
      const detalhe: unknown = evento.detail;
      if (
        typeof detalhe === "object" &&
        detalhe !== null &&
        "value" in detalhe &&
        (detalhe.value === "light" || detalhe.value === "dark")
      ) {
        setTheme(detalhe.value);
      }
    };

    el.addEventListener("change", aoTrocar);
    return () => el.removeEventListener("change", aoTrocar);
  }, [setTheme]);

  return (
    <div className={cn("inline-flex items-center", className)}>
      <lg-segmented
        ref={sliderRef}
        label="Alternar tema entre claro e escuro"
        refraction="8"
        bezel="0.45"
        curvature="3.5"
        specular="0.95"
        specular-width="2"
        className="lg-theme-slider"
      >
        <button
          type="button"
          value="light"
          role="radio"
          aria-checked={resolvedTheme === "light"}
          onClick={() => setTheme("light")}
          className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          <Sun aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>Claro</span>
        </button>

        <button
          type="button"
          value="dark"
          role="radio"
          aria-checked={resolvedTheme === "dark"}
          onClick={() => setTheme("dark")}
          className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco"
        >
          <Moon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span>Escuro</span>
        </button>
      </lg-segmented>

      <span className="sr-only" aria-live="polite">
        Tema atual: {resolvedTheme === "dark" ? "Escuro" : "Claro"}
      </span>
    </div>
  );
}
