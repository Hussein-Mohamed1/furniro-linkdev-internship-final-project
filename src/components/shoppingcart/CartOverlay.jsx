function CartOverlay({ isOpen, setIsCartOpen }) {
  return (
    <div
      onClick={() => setIsCartOpen(false)}
      className={`fixed inset-0 z-999 bg-black/60 transition-opacity duration-300 ${
        isOpen
          ? "visible opacity-100"
          : "invisible opacity-0"
      }`}
    />
  );
}

export default CartOverlay;