import type { ProductKey } from "@/types";
import type { CSSProperties } from "react";

export function HeroCan({
  scrollStyle,
  frameStyle,
  labelOpacity,
  active,
  onSelect,
}: {
  scrollStyle: CSSProperties;
  frameStyle: CSSProperties;
  labelOpacity: number;
  active: boolean;
  onSelect: (product: ProductKey) => void;
}) {
  return (
    <button
      className={`can can--hero${active ? " is-active" : ""}`}
      type="button"
      data-k="hero-can"
      data-product="green"
      aria-label="Nitro Green, 12.00 dollars"
      aria-pressed={active}
      style={scrollStyle}
      onClick={() => onSelect("green")}
    >
      <span className="can__motion">
        <span className="can__frame" style={frameStyle}>
          <span className="can__lift">
            <span className="can__intro">
              <span className="can__label-wrap">
                <img
                  className="can__label can__label--v"
                  src="../../assets/img/can-green.webp"
                  alt=""
                  width={513}
                  height={1354}
                  decoding="async"
                />
                <img
                  className="can__label can__label--h"
                  data-k="hero-label"
                  src="../../assets/img/can-hero.webp"
                  alt=""
                  width={1792}
                  height={680}
                  decoding="async"
                  fetchPriority="high"
                  style={{ opacity: labelOpacity }}
                />
              </span>
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
