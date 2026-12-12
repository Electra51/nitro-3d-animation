import { PRODUCTS } from "@/lib/products";
import { stageStyle } from "@/lib/stage-style";
import type { FlavourKey, FramePositions } from "@/types";

const FLAVOURS: readonly FlavourKey[] = ["eng", "red", "sky", "blue"];

export function Shadows({
  positions,
  unit,
}: {
  positions: FramePositions;
  unit: number;
}) {
  return (
    <>
      <img
        className="glow"
        data-k="glow"
        src="/assets/img/glow-green2.svg"
        alt=""
        aria-hidden="true"
        decoding="async"
        style={stageStyle(positions.glow, unit)}
      />
      {FLAVOURS.map((key) => {
        const shadow =
          PRODUCTS[key].shadow === "md" ? "shadow-md2" : "shadow-sm2";
        return (
          <img
            key={key}
            className="shadow"
            data-k={`shadow-${key}`}
            src={`/assets/img/${shadow}.svg`}
            alt=""
            aria-hidden="true"
            decoding="async"
            style={stageStyle(positions[`shadow-${key}`], unit)}
          />
        );
      })}
    </>
  );
}
