import { useCheckoutCart } from "@/hooks/useCart";
import { Link } from "react-router-dom";
import { Spinner } from "../ui/spinner";
import { toast } from "sonner";

function CartButtons({ setIsCartOpen }) {
  const { mutate: checkoutCart, isPending } = useCheckoutCart();
  function handleCheckout() {
    checkoutCart(
      {},
      {
        onSuccess: () => {
          setIsCartOpen(false);
          toast.success("Cart checked out successfully");
        },
        onError: () => {
          toast.error("Failed to checkout cart");
        },
      },
    );
  }
  return (
    <div className="flex justify-between gap-3.5 pb-7 pt-6.5">
      <Link to="/cart" onClick={() => setIsCartOpen(false)}>
        <button className="h-9.25 cursor-pointer rounded-[50px] border border-black bg-white px-7.5 py-1.5 font-[Poppins] text-xs font-normal text-black">
          Cart
        </button>
      </Link>
      <button
        onClick={handleCheckout}
        className="h-9.25 cursor-pointer rounded-[50px] border border-black bg-white px-7.5 py-1.5 font-[Poppins] text-xs font-normal text-black"
      >
        {isPending ? <Spinner /> : "CheckOut"}
      </button>

      <button className="h-9.25 rounded-[50px] border border-black bg-white px-7.5 py-1.5 font-[Poppins] text-xs font-normal text-black">
        Comparison
      </button>
    </div>
  );
}

export default CartButtons;
