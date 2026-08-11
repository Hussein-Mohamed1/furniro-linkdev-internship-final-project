export default function CartHeader() {
  return (
    <div className="hidden md:grid md:grid-cols-[3fr_2fr_1.5fr_2fr_0.5fr] h-13.75 w-full items-center bg-background-secondary px-0 font-primary text-base font-semibold text-text-dark rounded-px">
      <span className="pl-28 lg:pl-32 text-left">Product</span>
      <span className="text-center">Price</span>
      <span className="text-center">Quantity</span>
      <span className="text-center">Subtotal</span>
      <span aria-hidden="true" />
    </div>
  );
}