import { useState } from "react";
import AppRouter from "./routes/AppRouter.jsx";
import ShoppingCart from "./components/shoppingcart/ShoppingCart";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <AppRouter setIsCartOpen={setIsCartOpen} />

      <ShoppingCart
        isOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />
    </>
  );
}

export default App;