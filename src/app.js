const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/product.routes");
const orderRoutes = require("./routes/order.routes");
const wishRoutes = require("./routes/wish.routes");
const cartRoutes = require("./routes/cart.routes");

const app = express();

// ✅ TEMPORARY OPEN CORS (frontend deploy nahi hua)
app.use(
  cors({
    origin: true, // allow all origins
    credentials: true, // Clerk / cookies support
  }),
);

app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishRoutes);
app.use("/api/cart", cartRoutes);

module.exports = app;
