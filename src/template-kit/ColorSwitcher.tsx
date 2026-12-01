"use client";

import { CSSProperties, ReactNode, useEffect } from "react";
import { Palette, paletteVars } from "./palettes";

// Which colour palette the website uses: 0 to 4 (see this template's palettes in palettes.ts).
// Try them all in the live preview on https://www.rickyswebtemplates.com
export const ACTIVE_PALETTE = 0;

type ColorSwitcherProps = {
  palettes: Palette[];
  label?: string;
  children: ReactNode;
};

export default function ColorSwitcher({ palettes, children }: ColorSwitcherProps) {
  const palette = palettes[ACTIVE_PALETTE] ?? palettes[0];

  // Also set the colours on <html>, so the mobile menu (rendered outside this element) uses them
  useEffect(() => {
    Object.entries(paletteVars(palette)).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));
  }, [palette]);

  return <div style={paletteVars(palette) as CSSProperties}>{children}</div>;
}
