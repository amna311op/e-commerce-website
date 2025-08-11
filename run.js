const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://localhost:27017/ecommerce").then(async () => {
  await Product.deleteMany({}); // 🔥 Clear old products first

  await Product.insertMany([
    { name: "Shirt", price: 20, image: "/images/shirt.jpg" },
    { name: "Shoes", price: 50, image: "/images/shoes.jpg" },
    { name: "Jeans", price: 40, image: "/images/jeans.jpg" },
    { name: "Sweater", price: 70, image: "/images/sweater.jpg" }, // ✅ Changed
    { name: "Hat", price: 15, image: "/images/hat.jpg" },
    { name: "Watch", price: 120, image: "/images/watch.jpg" },
    { name: "Bag", price: 35, image: "/images/bag.jpg" },
    { name: "Sunglasses", price: 25, image: "/images/sunglasses.jpg" },
    { name: "Belt", price: 10, image: "/images/belt.jpg" },
    { name: "Scarf", price: 18, image: "/images/scarf.jpg" }
  ]);

  console.log("✅ All products added.");
  process.exit();
});
