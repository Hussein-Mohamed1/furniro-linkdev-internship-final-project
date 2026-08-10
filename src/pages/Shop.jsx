import { useState } from "react";
import Banner from '../components/common/Banner';
import ShopToolbar from '../components/product/ShopToolbar';
import ProductGrid from '../components/common/ProductGrid';
import Pagination from '../components/common/Pagination';
import { products } from '../data';

const PRODUCTS_PER_PAGE = 16;
const REPEATS_PER_SET = 4;

const setA = products.slice(0, 4).map((product) =>
  product.id === 1 ? { ...product, name: "Syltherine" } : product
);
const setB = products.slice(4, 8);

function buildPage(baseSet, pageLabel) {
  return Array.from({ length: REPEATS_PER_SET }, (_, cycle) =>
    baseSet.map((product) => ({
      ...product,
      id: `${product.id}-p${pageLabel}-${cycle}`,
    }))
  ).flat();
}

const pagesData = [
  buildPage(setA, 1),
  buildPage(setB, 2),
  buildPage(setA, 3),
];

export default function Shop() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = pagesData.length;

  const currentProducts = pagesData[currentPage - 1];
  const totalResults = totalPages * PRODUCTS_PER_PAGE;
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE + 1;
  const end = currentPage * PRODUCTS_PER_PAGE;

  return (
    <>
      <Banner />
      <ShopToolbar resultsText={`Showing ${start}–${end} of ${totalResults} results`} />
      <div className="py-10">
        <ProductGrid products={currentProducts} />
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </>
  );
}