const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const path = require("path");

const Product = require("./models/Product");
const Order = require("./models/Order");

dotenv.config();

const app = express();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// 🛍 In-memory cart (temporary)
let cart = [];

// ✅ Home Page (About Us + Button to view products)
app.get("/", (req, res) => {
  res.render("index"); // now only shows About Us
});

// ✅ Product Page (Show all products)
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.render("products", { products, cart });
});



// Add to Cart
app.post("/add-to-cart", (req, res) => {
  const { name, price, image } = req.body;
  if (name && price && image) {
    cart.push({ name, price, image });
  }
  res.redirect("/products");
});




// Checkout Page
app.get("/checkout", (req, res) => {
  res.render("checkout");
});

// Place Order
app.post("/place-order", async (req, res) => {
  const { name, address, email, phone } = req.body;

  await Order.create({
    name,
    address,
    email,
    phone,
    items: cart,
  });

  cart = []; // clear cart after order

  res.render("checkout", { orderPlaced: true });
});

 


// Start Server
app.listen(3000, () => console.log("🛒 Server running on http://localhost:3000"));


//remove-from-cart
app.post("/remove-from-cart", (req, res) => {
  const { name } = req.body;
  cart = cart.filter(item => item.name !== name);
  res.redirect("/products");
});
