const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const nodemailer = require("nodemailer");
const DeliveryAssignment = require("../models/DeliveryAssignment");
const DeliveryBoy = require("../models/DeliveryBoy");
const sendOrderMail = require("../utils/sendOrderMail");

// CREATE ORDER
router.post("/add", async (req, res) => {
  try {
    const {
      name,
      email,
      mobileNumber,
      weight,
      remarks,
      currentLocation,
    } = req.body;

    // Save order
    const newOrder = new Order({
      name,
      email,
      mobileNumber,
      weight,
      remarks,
      currentLocation: currentLocation,
      status: "Pending",
    });

    const savedOrder = await newOrder.save();

    // ✅ SEND EMAIL AFTER SAVE
    await sendOrderMail({
      email,
      name,
      orderId: savedOrder._id,
    });

    res.status(201).json({
      message: "Pickup scheduled successfully",
      orderId: savedOrder._id,
    });
  } catch (error) {
    console.error("ORDER ERROR:", error);
    res.status(500).json({ message: "Failed to schedule pickup" });
  }
});

module.exports = router;

// ===============================
// ✔ FINAL SMTP TRANSPORTER (WORKING)
// ===============================
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,       // smtp.gmail.com
  port: process.env.SMTP_PORT,       // 587
  secure: false,                     // must be false for 587
  auth: {
    user: process.env.SMTP_USER,     // gmail address from .env
    pass: process.env.SMTP_PASS,     // app password from .env
  },
});

// CREATE ORDER
router.post("/add", async (req, res) => {
  try {
    const { name, email, mobileNumber, weight, remarks, currentLocation } = req.body;

    if (!name || !email || !mobileNumber || !weight || !currentLocation)
      return res.status(400).json({ message: "Missing fields" });

    const order = new Order({
      name,
      email,
      mobileNumber,
      weight,
      remarks,
      currentLocation,
      status: "Pending",
    });

    await order.save();
    res.json({ message: "Order created", id: order._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// GET ALL ORDERS
router.get("/all", async (req, res) => {
  try {
    const orders = await Order.find({})
      .sort({ createdAt: -1 })
      .lean(); // ✅ faster + plain JS objects
    console.log("Order",orders)
    const mapped = orders.map((o) => ({
      id: o._id.toString(),
      orderId: o._id.toString(),
      name: o.name || "-",
      email: o.email || "-",
      mobileNumber: o.mobileNumber || "-",
      currentLocation: o.currentLocation || "Location not available", // ✅ FIX
      weight: o.weight || "-",
      remarks: o.remarks || "-",
      status: o.status || "Pending",
      orderDate: o.createdAt,
    }));
    //  console.log("Order",mapped)
    res.json(mapped);
  } catch (err) {
    console.error("GET ORDERS ERROR:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});
// Delete Data
router.delete("/delete/:id", async (req, res) => {
  try {
    const user = await Order.findByIdAndDelete(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Delete User Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});
// GET STATUS
router.get("/:id/status", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Not found" });

    res.json({ status: order.status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ===============================
// ✔ UPDATE STATUS + SEND EMAIL
// ===============================
router.patch("/:id/status", async (req, res) => {
  try {
    const { newStatus, assignedBoyId } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = newStatus;
    await order.save();

    // ⭐ NEW — SEND STATUS UPDATE EMAIL TO USER
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: order.email,
        subject: "Your Order Status Has Been Updated",
        html: `
          <h2>Hello ${order.name},</h2>
          <p>Your order status has been updated.</p>
          <p><strong>Order ID:</strong> ${order._id}</p>
          <p><strong>New Status:</strong> ${newStatus}</p>
          <p>Thank you for using TrashCash!</p>
        `,
      });
      console.log("Status email sent successfully.");
    } catch (mailErr) {
      console.error("Error sending status update email:", mailErr);
    }
    // ⭐ END OF EMAIL BLOCK

    // When admin confirms order, auto-create assignment
    if (newStatus === "Order Confirmed" && assignedBoyId) {
      const boy = await DeliveryBoy.findById(assignedBoyId);

      await DeliveryAssignment.create({
        orderId: order._id,
        deliveryBoyId: boy._id,
        deliveryBoyName: boy.deliveryBoyName,
        deliveryBoyPhone: boy.deliveryBoyPhone,
      });
    }

    res.json({ message: "Status updated", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});


router.post("/assign", async (req, res) => {
  try {
    const { orderId, deliveryBoyId } = req.body;

    if (!orderId || !deliveryBoyId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Get Delivery Boy
    const boy = await DeliveryBoy.findById(deliveryBoyId);
    if (!boy) {
      return res.status(404).json({ message: "Delivery boy not found" });
    }

    // Create or Update Assignment (avoid duplicate assignment)
    let assignment = await DeliveryAssignment.findOne({ orderId });

    if (assignment) {
      // Update assignment
      assignment.deliveryBoyId = deliveryBoyId;
      assignment.deliveryBoyName = boy.deliveryBoyName;
      assignment.deliveryBoyPhone = boy.deliveryBoyPhone;
    } else {
      // Create new assignment record
      assignment = new DeliveryAssignment({
        orderId,
        deliveryBoyId,
        deliveryBoyName: boy.deliveryBoyName,
        deliveryBoyPhone: boy.deliveryBoyPhone,
      });
    }

    await assignment.save();

    // Update Order Status
    order.status = "Out for Pick-up";
    await order.save();

    res.json({
      message: "Order assigned successfully",
      order,
      assignment,
    });
  } catch (error) {
    console.error("ASSIGN ERROR:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
});

module.exports = router;
