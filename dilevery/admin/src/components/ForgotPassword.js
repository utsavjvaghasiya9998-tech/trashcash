import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSendOtp = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:4000/api/deliveryboy/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (!res.ok) return alert(data.message);

    alert("OTP sent to your email!");
    navigate("/deliveryboy/verify-otp", { state: { email } });
  };

  return (
    <div style={container}>
      <h2>Forgot Password</h2>

      <form onSubmit={handleSendOtp}>
        <input
          type="email"
          placeholder="Enter registered email"
          style={input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button style={btn}>Send OTP</button>
      </form>
    </div>
  );
}

const container = { width: "350px", margin: "80px auto", textAlign: "center" };
const input = { width: "100%", padding: "12px", marginBottom: "12px" };
const btn = { width: "100%", padding: "12px", background: "green", color: "white", border: "none" };

export default ForgotPassword;
