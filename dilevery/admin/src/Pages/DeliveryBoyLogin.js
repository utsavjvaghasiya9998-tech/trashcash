import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaTruck } from "react-icons/fa";

function DeliveryBoyLogin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/deliveryboy/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Invalid credentials!");
        setLoading(false);
        return;
      }
      console.log(data.deliveryBoy)
      localStorage.setItem("deliveryBoyToken", data.token);
      localStorage.setItem("deliveryBoy", JSON.stringify(data.deliveryBoy));
      console.log(data.token);

      navigate("/dashboard");
    } catch (err) {
      alert("Server Error!");
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "18px" }}>
          <FaTruck style={{ fontSize: "55px", color: "#2e7d32" }} />
          <h2 style={styles.title}>Delivery Boy Login</h2>
          <p style={styles.subtitle}>Login to access your dashboard</p>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit}>

          {/* Email */}
          <div style={styles.inputWrapper}>
            <FaEnvelope style={styles.icon} />
            <input
              style={styles.input}
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div style={styles.inputWrapper}>
            <FaLock style={styles.icon} />
            <input
              style={styles.input}
              name="password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Login Button */}
          <button
            disabled={loading}
            style={{
              ...styles.button,
              background: loading ? "#66bb6a" : "#2e7d32",
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Register */}
        <p style={styles.text}>
          New user?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/deliveryboy/register")}
          >
            Register
          </span>
        </p>

        {/* Forgot Password */}
        <p style={styles.forgot} onClick={() => navigate("/deliveryboy/forgot-password")}>
          Forgot Password?
        </p>
      </div>
    </div>
  );
}

/* -------------------------------- */
/*             CSS Styles           */
/* -------------------------------- */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #c8e6c9, #e8f5e9)",
    padding: "20px",
  },

  card: {
    width: "390px",
    padding: "35px",
    background: "#fff",
    borderRadius: "22px",
    boxShadow: "0 12px 35px rgba(0,0,0,0.12)",
    transition: "0.3s",
  },

  title: {
    marginTop: "10px",
    fontSize: "26px",
    color: "#1b5e20",
    fontWeight: 700,
  },

  subtitle: {
    marginTop: "-6px",
    color: "#555",
    fontSize: "14px",
  },

  inputWrapper: {
    position: "relative",
    marginBottom: "20px",
  },

  icon: {
    position: "absolute",
    left: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#888",
    fontSize: "17px",
  },

  input: {
    width: "100%",
    padding: "14px 45px",
    borderRadius: "12px",
    border: "1px solid #dcdcdc",
    background: "#f3f3f3",
    color: "#222",
    fontSize: "16px",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "14px",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.2s",
  },

  text: {
    textAlign: "center",
    marginTop: "18px",
    color: "#333",
  },

  link: {
    color: "#1b5e20",
    fontWeight: 700,
    cursor: "pointer",
  },

  forgot: {
    textAlign: "center",
    marginTop: "12px",
    color: "#2e7d32",
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default DeliveryBoyLogin;
