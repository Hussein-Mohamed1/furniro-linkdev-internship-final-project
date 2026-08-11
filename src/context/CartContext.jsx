import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getCartItems, addToCart, deleteCartItem } from "../api/cartApi";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = useCallback(async () => {
    try {
      const data = await getCartItems();
      if (Array.isArray(data)) {
        const normalized = data.map((item) => ({
          ...item,
          price: !item.price || Number(item.price) < 100000 ? 250000 : Number(item.price),
        }));
        setCartItems(normalized);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addItem = async (productId, quantity = 1) => {
    try {
      await addToCart(productId, quantity);
      await fetchCart();
    } catch (error) {
      console.error("Failed to add item:", error);
    }
  };

  const updateQuantity = (cartItemId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const removeItem = async (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
    try {
      await deleteCartItem(cartItemId);
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const clearCart = () => setCartItems([]);

  const totalItemCount = cartItems.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        fetchCart,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalItemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
