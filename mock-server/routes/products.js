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

// Adds a review to a product
router.post("/:id/reviews", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${id} not found`,
    });
  }

  const { name, review, stars } = req.body;
  if (!name || !review || stars === undefined) {
    return res.status(400).json({
      success: false,
      message: "Missing review fields (name, review, stars)",
    });
  }

  product.reviews = product.reviews || [];

  const newReview = {
    id: product.reviews.length
      ? Math.max(...product.reviews.map((r) => r.id)) + 1
      : 1,
    name,
    review,
    stars: parseFloat(stars),
    date: new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
  };

  product.reviews.push(newReview);
  product.reviewsCount = product.reviews.length;

  const totalStars = product.reviews.reduce((sum, r) => sum + r.stars, 0);
  const averageRating = totalStars / product.reviewsCount;
  product.rating = Math.round(averageRating * 2) / 2;

  res.json({
    success: true,
    data: product,
  });
});

export default router;
