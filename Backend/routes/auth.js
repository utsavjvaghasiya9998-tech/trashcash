const express = require("express");
const router = express.Router();
const rateLimit = require("express-rate-limit");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Admin = require("../models/Admin.js");
const { sendOtpEmail } = require("../utils/email");

const OTP_EXP_MIN = Number(process.env.OTP_EXPIRY_MIN || 10);

/* ----------------------------------------------------
   OTP LIMITER
---------------------------------------------------- */
const otpLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: { message: "Too many OTP requests, try later" }
});

/* ----------------------------------------------------
   SEND OTP FOR SIGNUP
---------------------------------------------------- */
router.post("/send-otp", otpLimiter, async (req, res) => {
  try {
    const { email } = req.body;

    if (!email)
      return res.status(400).json({ message: "Email required" });

    const existingUser = await User.findOne({ email });

    if (existingUser && existingUser.verified) {
      return res.status(400).json({
        message: "User already exists. Please login."
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + OTP_EXP_MIN * 60 * 1000);

    let user = existingUser;

    if (!user) {
      user = new User({
        email,
        otp,
        otpExpires,
        verified: false,
      });
    } else {
      user.otp = otp;
      user.otpExpires = otpExpires;
      user.verified = false;
    }

    await user.save();
    await sendOtpEmail(email, otp);

    res.json({ message: "OTP sent successfully" });

  } catch (err) {
    console.error("send-otp error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* ----------------------------------------------------
   VERIFY OTP + COMPLETE SIGNUP
---------------------------------------------------- */
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp, name, phone, password } = req.body;
    console.log(req.body)
    if (!email || !otp || !name || !phone || !password)
      return res.status(400).json({ message: "All fields are required." });

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found." });

    if (user.otp !== otp)
      return res.status(400).json({ message: "Invalid OTP." });

    if (user.otpExpires < new Date())
      return res.status(400).json({ message: "OTP expired." });

    const hashedPassword = await bcrypt.hash(password, 10);

    user.name = name;
    user.phone = phone;
    user.password = hashedPassword;
    user.verified = true;
    user.otp = null;
    user.otpExpires = null;

    await user.save();

    res.json({ message: "Signup successful!", user });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});
router.delete("/delete/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Delete User Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ----------------------------------------------------
   USER LOGIN (email + password)
---------------------------------------------------- */
router.post("/user-login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email & password required." });

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found. Please signup." });

    if (!user.verified)
      return res.status(400).json({ message: "Please complete signup using OTP." });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Incorrect password." });

    return res.json({
      message: "Login successful",
      user,
    });

  } catch (error) {
    console.error("User login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});
/* ----------------------------------------------------
   GET USER LIST (Admin Users Page)
---------------------------------------------------- */
router.get("/getemail", async (req, res) => {
  try {
    // Send required fields
    const users = await User.find(
      {},
      "name phone email createdAt verified"
    ).sort({ createdAt: -1 });

    return res.json(users);
  } catch (err) {
    console.error("getemail error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});
/* ----------------------------------------------------
   ADMIN LOGIN (email + password)
---------------------------------------------------- */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email & password required." });

    // Check admin exists
    const admin = await Admin.findOne({ email });

    if (!admin)
      return res.status(400).json({ message: "Admin not found." });

    // Compare password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch)
      return res.status(400).json({ message: "Incorrect password." });

    // Create JWT token
    const token = jwt.sign(
      { id: admin._id, email: admin.email, role: "admin" },
      process.env.JWT_SECRET || "SECRET_KEY",
      { expiresIn: "7d" }
    );

    return res.json({
      message: "Admin login successful",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
      token,
    });

  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
