import ProductDetails from "@/components/product/productDetails/ProductDetails";
import Tabs from "../components/product/description/Tabs";

// Product data for the page — in a real app this would come from an API/route param
const product = {
  id: 1,
  name: "Asgaard sofa",
  subtitle: "Stylish cafe chair",
  price: 250000,
  oldPrice: 350000,
  rating: 4.5,
  reviewsCount: 5,
  isNewArrival: false,
  mainImage: "imgs/syltherine.jpg",
  gallery: [
    "imgs/syltherine-1.jpg",
    "imgs/syltherine-2.jpg",
    "imgs/syltherine-3.jpg",
    "imgs/syltherine-4.jpg",
  ],
  description:
    "Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.",
  sizes: ["L", "XL", "XS"],
  colors: ["#816dfa", "#000000", "#B88E2F"],
  maxQuantity: 10,
  sku: "SS001",
  category: "Sofas",
  tags: ["Sofa", "Chair", "Home", "Shop"],
  // Additional Information tab fields
  weight: "7 pounds",
  dimension: "242 x 140 x 140 mm",
  colorLabel: "Cream, Black",
  // Reviews tab
  reviews: [
    {
      id: 1,
      name: "fares",
      review:
        "It is the best item in the world and I like the way it matches my other living room furniture.",
      stars: 4.5,
      date: "07 Feb 2026",
    },
    {
      id: 2,
      name: "ahmed",
      review:
        "It is the best item in the world and I like the way it matches my other living room furniture.",
      stars: 3,
      date: "05 Jun 2026",
    },
    {
      id: 3,
      name: "sara",
      review:
        "It is the best item in the world and I like the way it matches my other living room furniture.",
      stars: 2.5,
      date: "05 May 2026",
    },
    {
      id: 4,
      name: "yara",
      review:
        "It is the best item in the world and I like the way it matches my other living room furniture.",
      stars: 5,
      date: "08 Jun 2026",
    },
    {
      id: 5,
      name: "jack",
      review:
        "It is the best item in the world and I like the way it matches my other living room furniture.",
      stars: 3.5,
      date: "12 Jun 2026",
    },
  ],
};

export default function ProductPage() {
  return (
    <>
      <ProductDetails />
      <Tabs
        description={product.description}
        images={product.gallery}
        weight={product.weight}
        dimension={product.dimension}
        color={product.colorLabel}
        reviews={product.reviews}
        reviewsCount={product.reviewsCount}
      />
    </>
  );
}
