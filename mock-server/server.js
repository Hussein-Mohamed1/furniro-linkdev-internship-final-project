import express from "express";
import cors from "cors";
import productsRouter from "./routes/products.js";
import cartRouter from "./routes/cart.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

//  Routes
app.use("/api/products", productsRouter);
app.use("/api/cart", cartRouter);

app.get("/", (req, res) => {
  res.json({ message: "Mock server is running ", port: PORT });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

//  Start
app.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
  console.log(`GET  /api/products`);
  console.log(`GET  /api/products?category=Sofa`);
  console.log(`GET  /api/products/:id`);
  console.log(`POST /api/products/:id/reviews`);
  console.log(`GET  /api/cart`);
  console.log(`POST /api/cart`);
  console.log(`DELETE /api/cart/:id`);
});
