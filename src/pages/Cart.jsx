import Banner from "../components/common/Banner";
import CartHeader from "../components/cart/CartHeader";
import CartItem from "../components/cart/CartItem";
import CartCheckout from "../components/cart/CartCheckout";

export default function Cart() {
  return (
    <>
      <Banner isCartPage />

      <section className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="mx-auto flex w-full max-w-360 flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-10 lg:px-8 xl:px-12">
          <div className="flex-1">
            <CartHeader />
            <CartItem />
          </div>

          <CartCheckout />
        </div>
      </section>
    </>
  );
}
