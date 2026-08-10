import Hero from "../components/home/Hero";
import BrowseRange from "../components/home/BrowseRange";
import OurProducts from "../components/common/OurProducts";
import { products } from "../data";

const homeProducts = products.slice(0, 8).map((product) =>
  product.id === 1 ? { ...product, name: "Syltherine" } : product
);

export default function Home() {
  return (
    <>
      <Hero />
      <BrowseRange />
      <OurProducts products={homeProducts} />
    </>
  );
}