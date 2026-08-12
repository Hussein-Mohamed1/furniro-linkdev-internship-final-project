import CartItems from "@/components/cart/CartItems";
import Banner from "../components/common/Banner";
import BannerIcons from "@/components/cart/BannerIcons/BannerIcons";

export default function Cart() {
  return (
    <>
      <Banner isCartPage />
      <CartItems />
      <BannerIcons />
    </>
  );
}
