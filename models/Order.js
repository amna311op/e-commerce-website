const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  name: String,
  address: String,
  items: Array,
});

module.exports = mongoose.model("Order", orderSchema);
