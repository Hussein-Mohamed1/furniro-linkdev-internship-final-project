import Stars from "../../common/Stars";
import { AddReview } from "./AddReview";

export default function Review({ reviews = [] }) {
  return (
    <div className="mx-auto flex w-full max-w-315 flex-col gap-6 font-primary">
      {reviews.map((item, index) => {
        const isLast = index === reviews.length - 1;
        return (
          <div
            key={item.id}
            className="w-full rounded-3xl bg-color-surface p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <strong className="text-lg font-semibold capitalize text-heading">
                {item.name}
              </strong>
              <Stars stars={item.stars} />
            </div>
            <p className="mt-2 text-sm text-text-footer">{item.date}</p>
            <p className="mt-4 text-sm leading-7 text-text-secondary md:text-base">
              {item.review}
            </p>
            {!isLast && (
              <hr className="mt-5 border-0 border-t border-product-separator/60" />
            )}
          </div>
        );
      }).reverse()}
      <AddReview />
    </div>
  );
}
