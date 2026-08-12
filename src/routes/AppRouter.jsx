import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import ProductPage from "../pages/ProductPage";
import Cart from "../pages/Cart";
import MainLayout from "../components/layout/MainLayout";

export default function AppRouter({ setIsCartOpen }) {
  return (
    <Routes>
      <Route
        path="/"
        element={<MainLayout setIsCartOpen={setIsCartOpen} />}
      >
        <Route index element={<Home />} />
        <Route
          path="/product"
          element={<Navigate to="/product/1" replace />}
        />
        <Route path="product/:productId" element={<ProductPage />} />
        <Route path="shop" element={<Shop />} />
        <Route path="cart" element={<Cart />} />
      </Route>
    </Routes>
  );
}

