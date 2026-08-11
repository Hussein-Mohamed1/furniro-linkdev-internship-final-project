import Banner from '../components/common/Banner';
import ShopToolbar from '../components/product/ShopToolbar';
import ProductGrid from '../components/common/ProductGrid';
import Pagination from '../components/common/Pagination';
import { shopProducts } from '../shopProducts';

export default function Shop() {
  return (
    <>
      <Banner />
      <Pagination products={shopProducts} itemsPerPage={16}>
        {(currentProducts, resultsText) => (
          <>
            <ShopToolbar resultsText={resultsText} />
            <div className="py-10">
              <ProductGrid products={currentProducts} />
            </div>
          </>
        )}
      </Pagination>
    </>
  );
}