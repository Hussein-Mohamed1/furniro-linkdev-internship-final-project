import Stars from "../../common/Stars";
import { AddReview } from "./AddReview";

const reviewData = [
  {
    id: 1,
    name: "fares",
    review:
      "it is the best item in the world and i like the way it match my other livingroom furntire",
    stars: 4.5,
    date: "07 Feb 2026",
  },
  {
    id: 2,
    name: "ahmed",
    review:
      "it is the best item in the world and i like the way it match my other livingroom furntire",
    stars: 3,
    date: "05 june 2026",
  },
  {
    id: 3,
    name: "sara",
    review:
      "it is the best item in the world and i like the way it match my other livingroom furntire",
    stars: 2.5,
    date: "05 may 2026",
  },
  {
    id: 4,
    name: "yara",
    review:
      "it is the best item in the world and i like the way it match my other livingroom furntire",
    stars: 5,
    date: "08 june 2026",
  },
  {
    id: 5,
    name: "jack",
    review:
      "it is the best item in the world and i like the way it match my other livingroom furntire",
    stars: 3.5,
    date: "12 june 2026",
  },
];

export default function Review() {
  return (
    <div className="mx-auto flex w-full  max-w-315 flex-col gap-6 font-primary">
      {reviewData.map((item, index) => {
        const isLast = index === reviewData.length - 1;

        return (
          <div
            key={item.id}
            className="w-full rounded-3xl bg-color-surface p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <strong className="text-lg font-semibold capitalize text-color-heading">
                {item.name}
              </strong>
              <Stars stars={item.stars} />
            </div>
            <p className="mt-2 text-sm text-color-text-footer">{item.date}</p>
            <p className="mt-4 text-sm leading-7 text-color-text-secondary md:text-base">
              {item.review}
            </p>
            {!isLast && (
              <hr className="mt-5 border-0 border-t border-color-product-separator/60" />
            )}
          </div>
        );
      })}
      <AddReview />
    </div>
  );
}
