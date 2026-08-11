import CartItems from "@/components/cart/CartItems";
import Banner from "../components/common/Banner";

export default function Cart() {
  return (
    <>
      <Banner isCartPage />
      <CartItems />
    </>
  );
}
