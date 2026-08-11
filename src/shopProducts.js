import { products } from "./data";

const setA = products.slice(0, 4).map((product) =>
  product.id === 1 ? { ...product, name: "Syltherine" } : product
);
const setB = products.slice(4, 8);

export const shopProducts = [
  ...Array(4).fill(setA).flat(),
  ...Array(4).fill(setB).flat(),
  ...Array(4).fill(setA).flat(),
].map((product, index) => ({ ...product, id: `${product.id}-${index}` }));