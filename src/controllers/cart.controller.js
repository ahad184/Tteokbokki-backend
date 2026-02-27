const Cart = require("../models/cart.models");
const Product = require("../models/product.models");
const mongoose = require("mongoose");

// Get cart
exports.getCart = async (req, res) => {
  try {
    const cartItems = await Cart.find({
      userId: req.auth.userId,
    }).populate("productId");

    // Filter out items where the product no longer exists
    const validCartItems = cartItems.filter((item) => item.productId !== null);

    res.json(validCartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add to cart or update quantity
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.auth.userId;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock <= 0) {
      return res.status(400).json({ message: "This product is out of stock." });
    }

    let cartItem = await Cart.findOne({ userId, productId });
    const requestedQuantity = quantity || 1;
    const newQuantity = cartItem ? cartItem.quantity + requestedQuantity : requestedQuantity;

    if (newQuantity > product.stock) {
      return res.status(400).json({ message: `Cannot add more than available stock (${product.stock}).` });
    }

    if (cartItem) {
      cartItem.quantity = newQuantity;
      await cartItem.save();
    } else {
      cartItem = await Cart.create({
        userId,
        productId,
        quantity: newQuantity,
      });
    }

    res.status(201).json(cartItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update quantity
exports.updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;

    let cartItem = await Cart.findOne({ _id: req.params.id, userId: req.auth.userId });

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    const product = await Product.findById(cartItem.productId);

    // Only check stock if we are INCREASING the quantity
    if (product && quantity > cartItem.quantity && quantity > product.stock) {
      return res.status(400).json({ message: `Cannot update quantity beyond available stock (${product.stock}).` });
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    res.json(cartItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove from cart
exports.removeFromCart = async (req, res) => {
  try {
    await Cart.findOneAndDelete({
      _id: req.params.id,
      userId: req.auth.userId,
    });
    res.json({ message: "Removed from cart" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Clear cart
exports.clearCart = async (req, res) => {
  try {
    await Cart.deleteMany({ userId: req.auth.userId });
    res.json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
