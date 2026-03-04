require("dotenv").config();
const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/product.routes");
const orderRoutes = require("./routes/order.routes");
const wishRoutes = require("./routes/wish.routes");
const cartRoutes = require("./routes/cart.routes");

const app = express();

// ========== CORS ==========
// Place this BEFORE all routes
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

// Optional: debug middleware to see requests
app.use((req, res, next) => {
  console.log("Origin:", req.headers.origin);
  next();
});

// Body parser
app.use(express.json());

// ========== ROUTES ==========
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishRoutes);
app.use("/api/cart", cartRoutes);

module.exports = app;
