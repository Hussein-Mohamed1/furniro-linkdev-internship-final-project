import { products } from "./data";

export const homeProducts = products.slice(0, 8).map((product) =>
  product.id === 1 ? { ...product, name: "Syltherine" } : product
);