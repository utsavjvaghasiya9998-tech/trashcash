const mongoose = require("mongoose");

const deliveryBoySchema = new mongoose.Schema(
    {
        deliveryBoyName: {
            type: String,
            required: true,
        },
        deliveryBoyPhone: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("DeliveryBoy", deliveryBoySchema);
