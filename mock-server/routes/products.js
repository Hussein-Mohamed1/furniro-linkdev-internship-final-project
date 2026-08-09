import { Router } from "express";
import { products } from "../data.js";

const router = Router();

// Returns all products or filters by category
router.get("/", (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
    return res.json({
      success: true,
      count: filtered.length,
      data: filtered,
    });
  }

  res.json({
    success: true,
    count: products.length,
    data: products,
  });
});

// Returns a product by id
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${id} not found`,
    });
  }

  res.json({
    success: true,
    data: product,
  });
});

export default router;
