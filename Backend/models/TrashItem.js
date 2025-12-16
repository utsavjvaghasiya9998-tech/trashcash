const mongoose = require("mongoose");

const TrashItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String }, // store base64 or URL
  description: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("TrashItem", TrashItemSchema);
