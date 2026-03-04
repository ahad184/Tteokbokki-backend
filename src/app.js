require("dotenv").config();
const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/product.routes");
const orderRoutes = require("./routes/order.routes");
const wishRoutes = require("./routes/wish.routes");
const cartRoutes = require("./routes/cart.routes");

const app = express();

// ========== CORS ==========
// Allow multiple origins
const allowedOrigins = [
  process.env.FRONTEND_URL, // Local frontend
  "https://tteokbokki-app.vercel.app/", // Deployed frontend
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin like Postman
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg = `The CORS policy for this site does not allow access from the specified Origin: ${origin}`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    credentials: true, // allow cookies/auth headers
  }),
);

// Optional: debug middleware to see requests
app.use((req, res, next) => {
  console.log("Request coming from:", req.headers.origin);
  console.log("Allowed origins:", allowedOrigins.join(", "));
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
