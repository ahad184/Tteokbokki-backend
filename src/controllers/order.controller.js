const Order = require("../models/order.models");
const Product = require("../models/product.models");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const { products, totalAmount } = req.body;

    const order = await Order.create({
      userId: req.auth.userId, // Clerk user
      products,
      totalAmount,
    });

    // Decrement stock for each ordered product
    for (const item of products) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: -(item.quantity || 1) },
      });
    }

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
