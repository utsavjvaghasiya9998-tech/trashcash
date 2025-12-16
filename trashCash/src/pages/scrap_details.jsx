import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaLeaf } from "react-icons/fa";

function ScrapDetails() {
  const [scrapItems, setScrapItems] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/trashitem/all")
      .then((response) => setScrapItems(response.data))
      .catch((error) => console.error("Error fetching scrap data:", error));
  }, []);

  // Animations (keyframes injected into document)
  const injectAnimations = () => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.body.appendChild(styleTag);
  };

  useEffect(() => {
    injectAnimations();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "70px 20px",
        background: "linear-gradient(to bottom, #f0fdf4, #dcfce7, #f7fee7)",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto 50px",
          textAlign: "center",
          opacity: 0,
          animation: "fadeIn 0.7s ease-out forwards",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.85)",
            padding: "30px 40px",
            borderRadius: "25px",
            border: "1px solid #86efac",
            backdropFilter: "blur(10px)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
            display: "inline-block",
          }}
        >
          <h1
            style={{
              fontSize: "36px",
              fontWeight: "800",
              color: "#064e3b",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <FaLeaf style={{ color: "#16a34a", fontSize: "32px" }} />
            Recyclable Materials
          </h1>

          <p
            style={{
              marginTop: "8px",
              color: "#374151",
              fontSize: "16px",
              fontWeight: 500,
            }}
          >
            Updated prices for recyclable items — turn your scrap into cash ♻️
          </p>
        </div>
      </div>

      {/* GRID */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gap: "30px",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        }}
      >
        {scrapItems.map((item, i) => (
          <div
            key={i}
            style={{
              background: "rgba(255,255,255,0.92)",
              borderRadius: "22px",
              border: "1px solid #bbf7d0",
              overflow: "hidden",
              boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
              transition: "0.4s ease",
              opacity: 0,
              animation: "slideUp 0.7s ease-out forwards",
              animationDelay: `${i * 0.12}s`,
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
          >
            {/* Image */}
            <div style={{ height: "190px", overflow: "hidden" }}>
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.6s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>

            {/* Content */}
            <div style={{ padding: "18px", textAlign: "center" }}>
              <span
                style={{
                  background: "#dcfce7",
                  color: "#047857",
                  padding: "5px 14px",
                  borderRadius: "20px",
                  fontWeight: "600",
                  fontSize: "14px",
                  display: "inline-block",
                }}
              >
                ₹ {item.price} / KG
              </span>

              <h3
                style={{
                  fontSize: "20px",
                  marginTop: "10px",
                  fontWeight: "700",
                  color: "#064e3b",
                }}
              >
                {item.name}
              </h3>

              <p style={{ color: "#6b7280", fontSize: "14px", marginTop: "4px" }}>
                Recycle responsibly — earn more 🌿
              </p>
            </div>

            {/* Eco Bar */}
            <div
              style={{
                height: "6px",
                background: "linear-gradient(to right, #059669, #10b981, #84cc16)",
              }}
            />
          </div>
        ))}
      </div>

      {scrapItems.length === 0 && (
        <p
          style={{
            textAlign: "center",
            marginTop: "40px",
            fontSize: "18px",
            color: "#666",
          }}
        >
          No recyclable items available right now.
        </p>
      )}
    </div>
  );
}

export default ScrapDetails;
