import Hero from "../components/home/Hero";
import BrowseRange from "../components/home/BrowseRange";
import OurProducts from "../components/common/OurProducts";
import { homeProducts } from "../homeProducts";

export default function Home() {
  return (
    <>
      <Hero />
      <BrowseRange />
      <OurProducts products={homeProducts} />
    </>
  );
}