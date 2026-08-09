import Inspiration from "@/components/home/inspiration/Inspiration";
import Hero from "../components/home/Hero/Hero";
import Share from "../components/home/Share/Share";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="bg-background-secondary text-5xl font-primary text-primary m-4 p-4 text-center">
        <i className="icon-grid"></i>
        Home
      </div>
      <Inspiration />
      <Share />
    </>
  );
}
