import { toast } from "sonner";
import { useCurrency } from "../../context/CurrencyContext";
import { useCart, useCheckoutCart } from "../../hooks/useCart";
import { Spinner } from "../ui/spinner";

export default function CartCheckout({ subtotal: propSubtotal }) {
  const { data: cartItems = [] } = useCart();
  const calculatedSubtotal = cartItems.reduce(
    (acc, item) =>
      acc + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0,
  );
  const subtotal = cartItems.length > 0 ? calculatedSubtotal : (propSubtotal || 0);

  const { formatPrice } = useCurrency();
  const { mutate: checkoutCart, isPending } = useCheckoutCart();
  function handleCheckout() {
    checkoutCart(
      {},
      {
        onSuccess: () => {
          toast.success("Cart checked out successfully");
        },
        onError: () => {
          toast.error("Failed to checkout cart");
        },
      },
    );
  }

  return (
    <aside className="flex flex-col items-center justify-between font-primary w-full lg:w-98.25 min-h-97.5 bg-background-secondary pt-3.75 px-6 sm:px-12 lg:px-17.5 pb-8 sm:pb-10 shadow-xs rounded-2xs border ">
      <h2 className="mb-6.25 text-center text-3xl font-semibold text-heading">
        Cart Totals
      </h2>

      <div className="w-full">
        <div className="w-full flex items-center justify-between mb-3.75 pb-4">
          <span className="text-base font-medium text-heading">Subtotal</span>
          <span className="text-base text-text-footer font-normal">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="w-full flex items-center justify-between gap-6">
          <span className="text-base font-medium text-heading">Total</span>
          <span className="text-xl font-medium text-primary">
            {formatPrice(subtotal)}
          </span>
        </div>
      </div>

      <button
        type="button"
        disabled={isPending}
        onClick={handleCheckout}
        className="flex justify-center items-center w-55.5 h-14.5 mb-3.75 bg-transparent text-text-dark border border-black rounded-3xl text-base font-primary cursor-pointer transition-all duration-300 ease-in-out hover:bg-primary hover:text-white hover:border-primary active:scale-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-text-dark disabled:hover:border-black"
      >
        {isPending ? <Spinner /> : "Check Out"}
      </button>
    </aside>
  );
}
