import CartItems from "@/components/cart/CartItems";
import Banner from "../components/common/Banner";
import BannerIcons from "@/components/BannerIcons/BannerIcons";

export default function Cart() {
  return (
    <>
      <Banner isCartPage />
      <CartItems />
      <BannerIcons />
    </>
  );
}
