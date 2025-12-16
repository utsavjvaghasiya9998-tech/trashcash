import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HistoryIcon from "@mui/icons-material/History";
import PaymentsIcon from "@mui/icons-material/Payments";
import LogoutIcon from "@mui/icons-material/Logout";

/* ---------------- LOGOUT ---------------- */

const DeliveryBoyLogout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:4000/api/deliveryboy/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      localStorage.removeItem("deliveryBoyToken");
      navigate("/deliveryboy/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div
      onClick={handleLogout}
      style={{
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "10px 14px",
        color: "#dc2626",
        fontWeight: 600,
      }}
    >
      <LogoutIcon />
      Logout
    </div>
  );
};

/* ---------------- NAVIGATION ---------------- */

const activeStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "10px 14px",
  borderRadius: "8px",
  fontWeight: 600,
  textDecoration: "none",
};

const getNavStyle = ({ isActive }) => ({
  ...activeStyle,
  color: isActive ? "#16a34a" : "#374151",
  backgroundColor: isActive ? "#dcfce7" : "transparent",
});

const NAVIGATION = [
  { kind: "header", title: "Main items" },

  {
    segment: "dashboard",
    title: "Dashboard",
    icon: <DashboardIcon />,
    element: (
      <NavLink to="/dashboard" end style={getNavStyle}>
        <DashboardIcon />
        Dashboard
      </NavLink>
    ),
  },

  {
    segment: "orders",
    title: "Orders",
    icon: <ShoppingCartIcon />,
    element: (
      <NavLink to="/orders" end style={getNavStyle}>
        <ShoppingCartIcon />
        Orders
      </NavLink>
    ),
  },

  {
    segment: "deliveryboypayout",
    title: "PayOut",
    icon: <PaymentsIcon />,
    element: (
      <NavLink to="/deliveryboypayout" end style={getNavStyle}>
        <PaymentsIcon />
        PayOut
      </NavLink>
    ),
  },

  {
    segment: "paymenthistory",
    title: "Payment History",
    icon: <HistoryIcon />,
    element: (
      <NavLink to="/paymenthistory" end style={getNavStyle}>
        <HistoryIcon />
        Payment History
      </NavLink>
    ),
  },

  { kind: "divider" },

  {
    title: "Logout",
    icon: <LogoutIcon />,
    element: <DeliveryBoyLogout />,
  },
];

export default NAVIGATION;
