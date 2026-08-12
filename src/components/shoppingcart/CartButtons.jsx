function CartButtons() {
  return (
    <div className="flex justify-between gap-3.5 pb-7 pt-6.5">
      <button className="h-9.25 rounded-[50px] border border-black bg-white px-7.5 py-1.5 font-[Poppins] text-xs font-normal text-black">
        Cart
      </button>

      <button className="h-9.25 rounded-[50px] border border-black bg-white px-7.5 py-1.5 font-[Poppins] text-xs font-normal text-black">
        Checkout
      </button>

      <button className="h-9.25 rounded-[50px] border border-black bg-white px-7.5 py-1.5 font-[Poppins] text-xs font-normal text-black">
        Comparison
      </button>
    </div>
  );
}

export default CartButtons;