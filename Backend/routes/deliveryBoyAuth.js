const express = require("express");
const bcrypt = require("bcryptjs");
const DeliveryBoy = require("../models/DeliveryBoy.js");
const generateToken = require("../utils/generateToken.js");
const authDelivery = require("../middleware/authDelivery.js");
const DeliveryAssignment = require("../models/DeliveryAssignment.js");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { deliveryBoyName, deliveryBoyPhone, email, password } = req.body;

    if (!deliveryBoyName || !deliveryBoyPhone || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await DeliveryBoy.findOne({ email });

    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await DeliveryBoy.create({
      deliveryBoyName,
      deliveryBoyPhone,
      email,
      password: hashedPassword,
    });

    return res.json({ message: "Registration successful", user });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const deliveryBoy = await DeliveryBoy.findOne({ email });

    if (!deliveryBoy) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, deliveryBoy.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    const token = generateToken(deliveryBoy._id);

    return res.status(200).json({
      message: "Login successful",
      token,
      deliveryBoy,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGOUT API
router.post("/logout", (req, res) => {
  try {
    // If using cookies
    res.clearCookie("deliveryBoyToken");

    // If using localStorage on frontend (most common)
    // Just return success message. Frontend will remove token.
    return res.status(200).json({ message: "Logout successful" });

  } catch (error) {
    return res.status(500).json({ message: "Logout failed", error: error.message });
  }
});

// FORGOT PASSWORD - SEND OTP
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  try {
    const deliveryBoy = await DeliveryBoy.findOne({ email });
    if (!deliveryBoy) {
      return res.status(404).json({ message: "Email not found!" });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    deliveryBoy.resetOtp = otp;
    deliveryBoy.otpExpire = Date.now() + 10 * 60 * 1000; // 10 mins
    await deliveryBoy.save();

    // TODO: Send email using nodemailer
    console.log("OTP:", otp);

    res.status(200).json({
      message: "OTP sent to email!",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error!" });
  }
});
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;

  try {
    const deliveryBoy = await DeliveryBoy.findOne({ email });

    if (!deliveryBoy || deliveryBoy.resetOtp != otp) {
      return res.status(400).json({ message: "Invalid OTP!" });
    }

    if (deliveryBoy.otpExpire < Date.now()) {
      return res.status(400).json({ message: "OTP expired!" });
    }

    res.status(200).json({ message: "OTP verified successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error!" });
  }
});
router.post("/reset-password", async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    const deliveryBoy = await DeliveryBoy.findOne({ email });
    if (!deliveryBoy) {
      return res.status(404).json({ message: "User not found!" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    deliveryBoy.password = hashedPassword;
    deliveryBoy.resetOtp = null;
    deliveryBoy.otpExpire = null;

    await deliveryBoy.save();

    res.status(200).json({ message: "Password reset successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Server error!" });
  }
});
// get only assigned orders
router.get("/assigned/:phone", async (req, res) => {
  const deliveryPhone = req.params.phone;

  const assignments = await DeliveryAssignment.find({ deliveryBoyPhone: deliveryPhone })
    .populate("orderId");

  res.json(assignments);
});
router.get("/my-orders", authDelivery, async (req, res) => {
  try {
    const boyId = req.deliveryBoy.id;

    const assignedOrders = await DeliveryAssignment
      .find({ deliveryBoyId: boyId })
      .populate("orderId");

    res.json(assignedOrders);
  } catch (error) {
    console.error("FETCH MY ORDERS ERROR:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/list", async (req, res) => {
  const boys = await DeliveryBoy.find();
  res.json(boys);
});

router.delete("/delete/:id", async (req, res) => {
  try {
    const boy = await DeliveryBoy.findByIdAndDelete(req.params.id);
    if (!boy) {
      return res.status(404).json({ message: "Delivery Boy not found" });
    }
    res.json({ message: "Delete Successfully" })
  } catch (error) {
    console.error("Delete Delivery Boy Error:", error);
    res.status(500).json({ message: "Server error" });
  }
})


module.exports = router;
