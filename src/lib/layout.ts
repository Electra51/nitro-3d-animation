import type { LayoutKey, ResolvedLayout } from "../types";
import { LAYOUT_ASPECT_BREAKPOINT, TABLET_MIN_WIDTH } from "./constants";
import { LAYOUTS } from "./layouts";

/**
 * 1920x1098 space, portrait viewports at least 640 px wide use tablet,
 * and everything else uses mobile.
 */
export function getLayoutKey(width: number, height: number): LayoutKey {
  if (width / height >= LAYOUT_ASPECT_BREAKPOINT) return "desktop";
  if (width >= TABLET_MIN_WIDTH) return "tablet";
  return "mobile";
}

export function resolveLayout(width: number, height: number): ResolvedLayout {
  const key = getLayoutKey(width, height);
  const spec = LAYOUTS[key];
  const unit = Math.min(width / spec.W, height / spec.H);

  return {
    key,
    spec,
    width,
    height,
    unit,
    extraX: width / unit - spec.W,
    extraY: height / unit - spec.H,
  };
}

export function designUnitsToPixels(designUnits: number, unit: number): number {
  return designUnits * unit;
}
