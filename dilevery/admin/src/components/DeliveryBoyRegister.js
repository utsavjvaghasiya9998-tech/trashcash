import React, { useState } from "react";
import { FaUser, FaPhone, FaEnvelope, FaTruck, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function DeliveryBoyRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    deliveryBoyName: "",
    deliveryBoyPhone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    // Password Match Validation
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const res = await fetch("http://localhost:4000/api/deliveryboy/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        deliveryBoyName: form.deliveryBoyName,
        email: form.email,
        deliveryBoyPhone: form.deliveryBoyPhone,
        password: form.password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Registration successful! Now login.");
    navigate("/login");
  };

  const inputWrapper = { position: "relative", marginBottom: "22px" };
  const icon = {
    position: "absolute",
    left: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#666",
  };
  const input = {
    width: "100%",
    padding: "14px 45px",
    borderRadius: "12px",
    border: "1px solid #dcdcdc",
    background: "#f9f9f9",
    fontSize: "15px",
    color: "black"
  };
  const eyeIcon = {
    position: "absolute",
    right: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    color: "#666",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #dcedc8, #f1f8e9)",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "390px",
          padding: "35px",
          background: "#fff",
          borderRadius: "22px",
          boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <FaTruck style={{ fontSize: "48px", color: "green" }} />
          <h2 style={{ marginTop: "12px", fontSize: "26px", color: "#2e2e2e" }}>
            Delivery Boy Register
          </h2>
        </div>

        <form onSubmit={onSubmit}>
          {/* Full Name */}
          <div style={inputWrapper}>
            <FaUser style={icon} />
            <input
              style={input}
              name="deliveryBoyName"
              placeholder="Full Name"
              value={form.deliveryBoyName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div style={inputWrapper}>
            <FaPhone style={icon} />
            <input
              style={input}
              name="deliveryBoyPhone"
              placeholder="Phone Number"
              value={form.deliveryBoyPhone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div style={inputWrapper}>
            <FaEnvelope style={icon} />
            <input
              style={input}
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div style={inputWrapper}>
            <FaLock style={icon} />
            <input
              style={input}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            {/* Show/Hide Toggle */}
            <span style={eyeIcon} onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div style={inputWrapper}>
            <FaLock style={icon} />
            <input
              style={input}
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
            {/* Show/Hide Toggle */}
            <span style={eyeIcon} onClick={() => setShowConfirm(!showConfirm)}>
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Submit Button */}
          <button
            style={{
              width: "100%",
              padding: "14px",
              background: "green",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              fontSize: "18px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Register
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "18px", fontSize: "15px", color: "black" }}>
          Already registered?{" "}
          <span
            style={{ color: "green", cursor: "pointer", fontWeight: "600" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default DeliveryBoyRegister;
