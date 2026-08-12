import Banner from "../components/common/Banner";
import ShopToolbar from "../components/product/ShopToolbar";
import ProductGrid from "../components/common/ProductGrid";
import Pagination from "../components/common/Pagination";
import { useProducts } from "../hooks/useProducts";
import { Spinner } from "@/components/ui/spinner";
import { useSearchParams } from "react-router-dom";
import BannerIcons from "@/components/cart/BannerIcons/BannerIcons";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const { data: products, isPending, isError } = useProducts(category);

  return (
    <>
      <Banner />
      {isPending ? (
        <div className="flex min-h-125 items-center text-primary justify-center">
          <Spinner className="size-20" />
        </div>
      ) : isError ? (
        <div className="flex items-center justify-center py-20 text-red-500 text-xl">
          Failed to load products. Please try again later.
        </div>
      ) : (
        <Pagination products={products} itemsPerPage={16}>
          {(currentProducts, resultsText) => (
            <>
              <ShopToolbar resultsText={resultsText} />
              <div className="py-10">
                <ProductGrid products={currentProducts} />
              </div>
            </>
          )}
        </Pagination>
      )}
      <BannerIcons />
    </>
  );
}
