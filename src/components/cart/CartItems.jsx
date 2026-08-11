import { useCart } from "@/hooks/useCart";
import CartItem from "./CartItem";
import CartHeader from "./CartHeader";
import CartCheckout from "./CartCheckout";
import { Spinner } from "../ui/spinner";

export default function CartItems() {
  const { data: cartItems = [], isPending } = useCart();

  if (isPending) {
    return (
      <section className="flex min-h-125 color-primary items-center justify-center bg-surface">
        <Spinner />
      </section>
    );
  }

  const subtotal = cartItems.reduce(
    (acc, item) =>
      acc + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0,
  );

  return (
    <section className="bg-surface py-10 sm:py-12 lg:py-16">
      <div className="mx-auto flex w-full max-w-360 flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-8 lg:px-8 xl:gap-10 xl:px-12">
        {cartItems.length === 0 ? (
          <div className="flex w-full items-center justify-center py-32">
            <p className="font-primary text-4xl font-semibold text-text-footer">
              Cart is empty!
            </p>
          </div>
        ) : (
          <>
            <div className="w-full flex-1">
              <CartHeader />

              <div className="mt-13.75 flex flex-col gap-6">
                {cartItems.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </div>

            <CartCheckout subtotal={subtotal} />
          </>
        )}
      </div>
    </section>
  );
}
