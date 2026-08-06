export default function Stars({ stars }) {
  const hasHalfStar = Number(stars) % 1 === 0.5;
  const fullStars = Math.floor(Number(stars));
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: fullStars }, (_, index) => (
        <span key={index} className="icon-star text-xl"></span>
      ))}
      {hasHalfStar && <span className="icon-half-star text-xl"></span>}
    </div>
  );
}
