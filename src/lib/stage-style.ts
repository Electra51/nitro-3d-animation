import type { CSSProperties } from "react";
import type { PositionedElement } from "../types";

const anchorTransform = (anchor: PositionedElement["anchor"]) =>
  anchor === "c"
    ? " translate(-50%, -50%)"
    : anchor === "tr"
      ? " translate(-100%, 0)"
      : "";

export function stageStyle(
  position: PositionedElement,
  unit: number,
): CSSProperties {
  const x = (position.x * unit).toFixed(3);
  const y = (position.y * unit).toFixed(3);
  const rotation = position.rotation ? ` rotate(${position.rotation}deg)` : "";
  const scale = ` scale(${(position.scale ?? 1).toFixed(6)})`;

  return {
    transform: `translate3d(${x}px, ${y}px, 0)${anchorTransform(position.anchor)}${rotation}${scale}`,
    opacity: position.opacity ?? 1,
    ...(position.width !== undefined
      ? { width: `${(position.width * unit).toFixed(3)}px` }
      : {}),
  };
}

export function stageScrollStyle(
  position: PositionedElement,
  unit: number,
): CSSProperties {
  const x = (position.x * unit).toFixed(3);
  const y = (position.y * unit).toFixed(3);

  return {
    transform: `translate3d(${x}px, ${y}px, 0)${anchorTransform(position.anchor)}`,
    opacity: position.opacity ?? 1,
  };
}

export function stageFrameStyle(position: PositionedElement): CSSProperties {
  return {
    transform: `rotate(${position.rotation ?? 0}deg) scale(${(position.scale ?? 1).toFixed(6)})`,
  };
}
