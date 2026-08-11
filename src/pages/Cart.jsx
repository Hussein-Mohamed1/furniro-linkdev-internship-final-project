import Banner from "../components/common/Banner";
import CartHeader from "../components/cart/CartHeader";
import CartItem from "../components/cart/CartItem";
import CartCheckout from "../components/cart/CartCheckout";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, subtotal, removeItem, updateQuantity } = useCart();

  return (
    <>
      <Banner isCartPage />

      <section className="bg-surface py-10 sm:py-12 lg:py-16">
        <div className="mx-auto flex w-full max-w-360 flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-start lg:gap-8 xl:gap-10 lg:px-8 xl:px-12">
          {cartItems.length === 0 ? (
            <div className="flex w-full items-center justify-center py-32">
              <p className="font-primary text-4xl font-semibold text-text-footer">Cart is empty!</p>
            </div>
          ) : (
            <>
              <div className="flex-1 w-full">
                <CartHeader />
                <div className="mt-13.75 flex flex-col gap-6">
                  {cartItems.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onRemove={() => removeItem(item.id)}
                      onUpdateQuantity={(qty) => updateQuantity(item.id, qty)}
                    />
                  ))}
                </div>
              </div>

              <CartCheckout subtotal={subtotal} />
            </>
          )}
        </div>
      </section>
    </>
  );
}

