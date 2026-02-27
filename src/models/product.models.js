const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  name: { type: String }, // support both
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String },
  category: { type: String },
  rating: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  tags: [String],
  weight: String
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
