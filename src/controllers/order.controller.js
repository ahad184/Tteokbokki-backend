const Order = require("../models/order.models");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const { products, totalAmount } = req.body;

    const order = await Order.create({
      userId: req.auth.userId, // Clerk user
      products,
      totalAmount,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get logged-in user orders
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.auth.userId,
    }).populate("products.productId");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
