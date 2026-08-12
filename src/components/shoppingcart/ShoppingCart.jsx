import CartHeader from "./CartHeader";
import CartItem from "./CartItem";
import CartButtons from "./CartButtons";
import CartOverlay from "./CartOverlay";
import { Spinner } from "../ui/spinner";
import { useCart } from "@/hooks/useCart";
import { useCurrency } from "@/context/CurrencyContext";

import asgaardSofa from "@/assets/images/common/shop-cart/Asgaard-sofa-5.png";

function ShoppingCart({ isOpen, setIsCartOpen }) {
  const { data: cartItems = [], isPending } = useCart();
  const { formatPrice } = useCurrency();

  if (isPending) {
    return (
      <div className="flex min-h-125 items-center text-primary justify-center">
        <Spinner className="size-20" />
      </div>
    );
  }
  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0,
  );

  return (
    <div className="fixed inset-0 z-1000 pointer-events-none overflow-hidden">
      <CartOverlay isOpen={isOpen} setIsCartOpen={setIsCartOpen} />

      <div
        className={`pointer-events-auto fixed top-0 right-0 z-1000 h-screen w-104.25 overflow-y-auto bg-white transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="w-full pl-6.75 pb-96 pr-10 pt-7">
          <CartHeader setIsCartOpen={setIsCartOpen} />

          <div className="flex flex-col">
            {cartItems.map((product) => (
              <CartItem
                key={product.id}
                product={{
                  ...product,
                  image: product.image || asgaardSofa,
                }}
              />
            ))}
          </div>

          <div className="flex justify-between pb-5.75 pt-63.25">
            <span className="text-[16px] font-normal text-black">Subtotal</span>

            <span className="text-base font-semibold text-primary">
              {formatPrice(subtotal)}
            </span>
          </div>

          <hr className="-ml-6.75 -mr-10 h-px border-none bg-text-footer" />

          <CartButtons setIsCartOpen={setIsCartOpen} />
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;
