"use client";

import { useEffect } from "react";

const SCRIPT_ID = "atitudinal-liquid-glass-loader";

export function LiquidGlassLoader() {
  useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) return;

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.type = "module";
    script.src = "/vendor/liquid-glass/components.js";
    document.head.appendChild(script);
  }, []);

  return null;
}
