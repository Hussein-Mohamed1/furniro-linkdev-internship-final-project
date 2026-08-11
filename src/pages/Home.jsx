import Inspiration from "@/components/home/inspiration/Inspiration";
import Hero from "../components/home/Hero/Hero";
import Share from "../components/home/Share/Share";
import BrowseRange from "../components/home/BrowseRange";
import OurProducts from "../components/common/OurProducts";
import { homeProducts } from "../homeProducts";

export default function Home() {
  return (
    <>
      <Hero />
      <Inspiration />
      <Share />
      <BrowseRange />
      <OurProducts products={homeProducts} />
    </>
  );
}
