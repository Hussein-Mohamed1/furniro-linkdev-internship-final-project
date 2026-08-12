import { Router } from "express";
import { cartItems, products } from "../data.js";

const router = Router();

// Returns all current cart items
router.get("/", (req, res) => {
  res.json({
    success: true,
    count: cartItems.length,
    data: cartItems,
  });
});

// Adds a product to the cart
router.post("/", (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({
      success: false,
      message: "productId is required",
    });
  }

  const product = products.find((p) => p.id === Number(productId));
  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${productId} not found`,
    });
  }

  // Check if item already exists in cart
  const existingIndex = cartItems.findIndex(
    (item) => item.productId === Number(productId),
  );

  if (existingIndex !== -1) {
    const newQuantity = cartItems[existingIndex].quantity + Number(quantity);
    cartItems[existingIndex].quantity = product.maxQuantity
      ? Math.min(newQuantity, product.maxQuantity)
      : newQuantity;

    return res.json({
      success: true,
      message: "Cart item quantity updated",
      data: cartItems[existingIndex],
    });
  }

  // Add new cart item
  const initialQuantity = product.maxQuantity
    ? Math.min(Number(quantity), product.maxQuantity)
    : Number(quantity);

  const newItem = {
    id: cartItems.length > 0 ? Math.max(...cartItems.map((i) => i.id)) + 1 : 1,
    productId: product.id,
    name: product.name,
    price: product.price,
    quantity: initialQuantity,
    image: product.mainImage,
  };

  cartItems.push(newItem);

  res.status(201).json({
    success: true,
    message: "Item added to cart",
    data: newItem,
  });
});

// Removes a cart item
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = cartItems.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Cart item with id ${id} not found`,
    });
  }

  const removed = cartItems.splice(index, 1)[0];
  res.json({
    success: true,
    message: "Item removed from cart",
    data: removed,
  });
});

// Update cart item quantity
router.patch("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { quantity } = req.body;
  const index = cartItems.findIndex((item) => item.id === id);
  if (index === -1) return res.status(404).json({ success: false });
  cartItems[index].quantity = Math.max(1, Number(quantity) || 1);
  res.json({ success: true, data: cartItems[index] });
});

// Checkout cart
router.post("/checkout", (req, res) => {
  cartItems.length = 0;

  res.json({
    success: true,
    message: "Cart checked out successfully",
  });
});

export default router;
