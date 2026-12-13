import type { DetailedHTMLProps, HTMLAttributes } from "react";

export interface LgSegmentedElement extends HTMLElement {
  value: string;
  refresh(): void;
}

export interface LgPanelAttributes
  extends DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> {
  radius?: string | number;
  refraction?: string | number;
  bezel?: string | number;
  curvature?: string | number;
  ior?: string | number;
  chroma?: string | number;
  blur?: string | number;
  specular?: string | number;
  "specular-width"?: string | number;
  "light-angle"?: string | number;
  tone?: "light" | "dark";
  backdrop?: string;
}

export interface LgSegmentedAttributes
  extends DetailedHTMLProps<
    HTMLAttributes<LgSegmentedElement>,
    LgSegmentedElement
  > {
  value?: string;
  label?: string;
  refraction?: string | number;
  bezel?: string | number;
  curvature?: string | number;
  specular?: string | number;
  "specular-width"?: string | number;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "lg-panel": LgPanelAttributes;
      "lg-segmented": LgSegmentedAttributes;
    }
  }
}
