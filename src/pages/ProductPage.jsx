import { useParams } from "react-router-dom";

export default function ProductPage() {
  const { productId } = useParams();
  return (
    <div className="text-4xl font-primary text-primary p-4 m-4 bg-background-secondary text-center">
      <i className="icon-heart"></i>
      ProductPage for product: {productId}
    </div>
  );
}
