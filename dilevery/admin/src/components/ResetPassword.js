import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const { state } = useLocation();
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:4000/api/deliveryboy/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: state.email, password }),
    });

    const data = await res.json();

    if (!res.ok) return alert(data.message);

    alert("Password reset successful!");
    navigate("/deliveryboy/login");
  };

  return (
    <div style={container}>
      <h2>Reset Password</h2>

      <form onSubmit={handleReset}>
        <input
          type="password"
          placeholder="Enter new password"
          style={input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button style={btn}>Update Password</button>
      </form>
    </div>
  );
}

const container = { width: "350px", margin: "80px auto", textAlign: "center" };
const input = { width: "100%", padding: "12px", marginBottom: "12px" };
const btn = { width: "100%", padding: "12px", background: "green", color: "white", border: "none" };

export default ResetPassword;
