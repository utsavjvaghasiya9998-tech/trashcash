const mongoose = require("mongoose");

const DeliveryAssignmentSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
  deliveryBoyId: { type: mongoose.Schema.Types.ObjectId, ref: "DeliveryBoy" },
  deliveryBoyName: String,
  deliveryBoyPhone: String,
  assignedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("DeliveryAssignment", DeliveryAssignmentSchema);
