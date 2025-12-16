const mongoose = require("mongoose");

const PayoutSchema = new mongoose.Schema({
  userId: String,
  upiId: String,
  amount: Number,
  remarks: String,
  status: { type: String, default: "Pending" }, // Pending, Completed
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payout", PayoutSchema);
