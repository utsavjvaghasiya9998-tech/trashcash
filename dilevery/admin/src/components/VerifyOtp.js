import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const { state } = useLocation();
  const navigate = useNavigate();

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:4000/api/deliveryboy/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: state.email, otp }),
    });

    const data = await res.json();

    if (!res.ok) return alert(data.message);

    alert("OTP Verified!");
    navigate("/deliveryboy/reset-password", { state: { email: state.email } });
  };

  return (
    <div style={container}>
      <h2>Verify OTP</h2>

      <form onSubmit={handleVerifyOtp}>
        <input
          type="text"
          placeholder="Enter OTP"
          style={input}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button style={btn}>Verify</button>
      </form>
    </div>
  );
}

const container = { width: "350px", margin: "80px auto", textAlign: "center" };
const input = { width: "100%", padding: "12px", marginBottom: "12px" };
const btn = { width: "100%", padding: "12px", background: "green", color: "white", border: "none" };

export default VerifyOtp;
