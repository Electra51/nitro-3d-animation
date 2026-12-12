import { PRODUCTS } from "@/lib/products";
import type { ProductKey } from "@/types";
import type { CSSProperties } from "react";

export function ProductInfo({
  product,
  displayProduct,
  featured,
  active,
  style,
}: {
  product: ProductKey;
  displayProduct: ProductKey;
  featured: boolean;
  active: boolean;
  style: CSSProperties;
}) {
  const info = PRODUCTS[displayProduct];

  return (
    <div
      className={`info${featured ? " info--featured" : ""}${active ? " is-active" : ""}`}
      data-k={`info-${product}`}
      data-info={product}
      aria-live={featured ? "polite" : undefined}
      style={style}
    >
      <h3>{info.name}</h3>
      <p className="text-muted">High intensity</p>
      <strong>{info.price}</strong>
    </div>
  );
}
