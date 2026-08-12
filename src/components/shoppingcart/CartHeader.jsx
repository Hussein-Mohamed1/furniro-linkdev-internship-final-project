function CartHeader({setIsCartOpen}) {
  return (
    <>
      <div className="flex items-center justify-between pb-6.5">
        <span className="text-2xl font-semibold text-black">
          Shopping Cart
        </span>

        <i className="icon-close-cart block cursor-pointer text-[20px] text-text-footer"
        onClick={() => setIsCartOpen(false)}></i>
      </div>

      <hr className="mr-10.5 h-px border-none bg-text-footer" />
    </>
  );
}

export default CartHeader;