require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./src/models/product.models");

const checkDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
    const count = await Product.countDocuments();
    console.log(`Product count: ${count}`);
    if (count > 0) {
      const sample = await Product.findOne();
      console.log("Sample product:", sample);
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkDB();
