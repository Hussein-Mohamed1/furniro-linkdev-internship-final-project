import { useState, useMemo } from "react";
import Banner from "../components/common/Banner";
import ShopToolbar from "../components/product/ShopToolbar";
import ProductGrid from "../components/common/ProductGrid";
import Pagination from "../components/common/Pagination";
import { useProducts } from "../hooks/useProducts";
import { Spinner } from "@/components/ui/spinner";
import { useSearchParams } from "react-router-dom";
import BannerIcons from "@/components/BannerIcons/BannerIcons";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const { data: products, isPending, isError } = useProducts(category);

  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("Default");
  const [itemsPerPage, setItemsPerPage] = useState("16");

  const processedProducts = useMemo(() => {
    if (!products) return [];

    let result = [...products];

    // Filter by category
    if (filterCategory !== "all") {
      result = result.filter(
        (p) => p.category?.toLowerCase() === filterCategory.toLowerCase(),
      );
    }

    // Sort by price or rating
    if (sortBy === "Price") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "Rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return result;
  }, [products, filterCategory, sortBy]);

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
        <Pagination
          products={processedProducts}
          itemsPerPage={Number(itemsPerPage)}
        >
          {(currentProducts, resultsText) => (
            <>
              <ShopToolbar
                resultsText={resultsText}
                filterCategory={filterCategory}
                onFilterChange={setFilterCategory}
                sortBy={sortBy}
                onSortChange={setSortBy}
                itemsPerPage={itemsPerPage}
                onItemsPerPageChange={setItemsPerPage}
              />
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
