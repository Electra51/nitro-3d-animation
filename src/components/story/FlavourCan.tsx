import type { FlavourKey } from "@/types";
import type { CSSProperties } from "react";

export function FlavourCan({
  product,
  name,
  price,
  image,
  imageWidth,
  imageHeight,
  tabIndex,
  active,
  style,
  onSelect,
}: {
  product: FlavourKey;
  name: string;
  price: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  tabIndex: number;
  active: boolean;
  style: CSSProperties;
  onSelect: (product: FlavourKey) => void;
}) {
  return (
    <button
      className={`can can--product${active ? " is-active" : ""}`}
      type="button"
      data-k={`can-${product}`}
      data-product={product}
      aria-label={`${name}, ${price.replace(" $", "")} dollars`}
      aria-pressed={active}
      tabIndex={tabIndex}
      style={style}
      onClick={() => onSelect(product)}
    >
      <span className="can__lift">
        <img
          src={image}
          alt=""
          width={imageWidth}
          height={imageHeight}
          loading="lazy"
          decoding="async"
        />
      </span>
    </button>
  );
}
