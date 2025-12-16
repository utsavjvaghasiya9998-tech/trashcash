import { Typography } from "antd";
import { useNavigate } from "react-router-dom";

function AppHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken"); // Remove admin token
    navigate("/login"); // Redirect to login page
  };

  return (
    <div
      className="AppHeader"
      style={{
        width: "100%",
        height: "70px",
        background: "#fff",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        position: "fixed",
        top: 0,
        zIndex: 999,
      }}
    >
      {/* LEFT SECTION: LOGO + TITLE */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <img
          src="/3785dbcd-e704-4ee2-bb85-b01499dd1a57.jpeg"
          alt="logo"
          style={{
            width: "60px",
            height: "60px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />

        <Typography.Title
          level={3}
          style={{
            margin: 0,
            fontWeight: 600,
            color: "#333",
          }}
        >
          Trash-Cash Admin
        </Typography.Title>
      </div>

      {/* RIGHT SECTION: LOGOUT BUTTON */}
      <button
        onClick={handleLogout}
        style={{
          padding: "10px 20px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default AppHeader;
