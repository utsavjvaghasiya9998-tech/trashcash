const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String,  trim: true },

  phone: {
    type: String, 
    trim: true,
    match: /^[0-9]{10}$/, // 10-digit mobile number
  },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  verified: { type: Boolean, default: false },
  otp: { type: String },
  otpExpires: { type: Date },
  password: { type: String},
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", UserSchema);
