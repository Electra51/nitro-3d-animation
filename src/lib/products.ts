import type { Product, ProductKey } from "../types";

export const PRODUCTS = {
  eng: { name: "Nitro ENG", price: "10.58 $", shadow: "sm" },
  red: { name: "Nitro Red", price: "11.00 $", shadow: "md" },
  green: { name: "Nitro Green", price: "12.00 $" },
  sky: { name: "Nitro Sky", price: "11.00 $", shadow: "md" },
  blue: { name: "Nitro Blue", price: "10.58 $", shadow: "sm" },
} as const satisfies Record<ProductKey, Product>;
