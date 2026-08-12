import RangeItem from "./RangeItem";
import diningImg from "../../assets/images/home/browse/dining.jpg";
import livingImg from "../../assets/images/home/browse/living.jpg";
import bedroomImg from "../../assets/images/home/browse/bedroom.jpg";

export default function BrowseRange() {
  const items = [
    { image: diningImg, label: "Dining" },
    { image: livingImg, label: "Living" },
    { image: bedroomImg, label: "Bedroom" },
  ];

  return (
    <section className="text-center font-primary px-5 pt-[3.5rem] pb-[3.75rem]">
      <h2 className="text-[2rem] font-bold text-heading mb-0">
        Browse The Range
      </h2>
      <p className="text-[1.25rem] font-normal text-text-gray mb-10">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="flex justify-center gap-5 flex-wrap md:flex-nowrap">
        {items.map((item) => (
          <RangeItem key={item.label} image={item.image} label={item.label} />
        ))}
      </div>
    </section>
  );
}
