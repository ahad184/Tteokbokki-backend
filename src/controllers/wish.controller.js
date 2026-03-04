const Wishlist = require("../models/wish.models");
const mongoose = require("mongoose");

// Add to wishlist
exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const exists = await Wishlist.findOne({
      userId: req.auth.userId,
      productId,
    });

    if (exists) {
      return res.status(400).json({ message: "Already in wishlist" });
    }

    const wish = await Wishlist.create({
      userId: req.auth.userId,
      productId,
    });

    res.status(201).json(wish);
  } catch (error) {
    console.error("Add to Wishlist Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get wishlist
exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({
      userId: req.auth.userId,
    }).populate("productId");

    // Filter out items where the product no longer exists
    const validWishlist = wishlist.filter(item => item.productId !== null);

    res.json(validWishlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove from wishlist
exports.removeFromWishlist = async (req, res) => {
  try {
    const deleted = await Wishlist.findOneAndDelete({
      _id: req.params.id,
      userId: req.auth.userId,
    });
    if (!deleted) {
      return res.status(404).json({ message: "Wishlist item not found" });
    }
    res.json({ message: "Removed from wishlist" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
