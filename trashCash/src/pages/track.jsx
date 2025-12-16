import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaCheckCircle,
  FaHourglassHalf,
  FaShippingFast,
  FaBoxOpen,
  FaLeaf,
} from "react-icons/fa";

const Track = () => {
  const [orderId, setOrderId] = useState("");
  const [orderStatus, setOrderStatus] = useState("");
  const [trackingActive, setTrackingActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const statusOptions = [
    { label: "Pending", icon: <FaHourglassHalf className="text-yellow-500" size={24} /> },
    { label: "Order Confirmed", icon: <FaCheckCircle className="text-blue-600" size={24} /> },
    { label: "Out for Pick-up", icon: <FaShippingFast className="text-orange-500" size={24} /> },
    { label: "Order Completed", icon: <FaBoxOpen className="text-green-500" size={24} /> },
  ];

  const statusIndex = statusOptions.findIndex(
    (step) => step.label === orderStatus
  );

  const fetchOrderStatus = async () => {
    if (!orderId.trim()) {
      toast.error("Please enter a valid Order ID");
      setTrackingActive(false);
      return;
    }

    setLoading(true);

    try {
      // ✅ ONLY VALID API (safe)
      const res = await axios.get(
        `http://localhost:4000/api/orders/${orderId}/status`
      );

      if (!res.data?.status) {
        throw new Error("Invalid order");
      }

      setOrderStatus(res.data.status);
      setTrackingActive(true);

      toast.success("Order status fetched successfully");
    } catch (err) {
      setTrackingActive(false);
      setOrderStatus("");
      toast.error("Order not found. Please check your Order ID");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-[100] bg-gradient-to-b from-green-50 via-emerald-50 to-lime-100 py-16 px-6 flex justify-center items-start">

      {/* MAIN CARD */}
      <div className="w-full max-w-3xl bg-white/70 backdrop-blur-xl rounded-3xl 
                      shadow-[0_20px_60px_rgba(0,0,0,0.12)] p-10 
                      animate-[fadeIn_0.8s_ease-out_forwards]">

        {/* TITLE */}
        <h2 className="text-4xl font-extrabold text-[#0b3d2e] flex justify-center gap-3 items-center mb-10">
          <FaLeaf className="text-green-600" /> Track Your Order
        </h2>

        {/* INPUT BOX */}
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Enter Order ID"
            className="px-4 py-3 w-64 rounded-l-xl bg-white border shadow-sm 
                       focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          />

          <button
            onClick={fetchOrderStatus}
            disabled={loading}
            className={`px-6 py-3 font-semibold rounded-r-xl shadow-md transition-all 
                        hover:scale-[1.04] active:scale-95
                        ${
                          loading
                            ? "bg-gray-400 text-white cursor-not-allowed"
                            : "bg-emerald-600 hover:bg-emerald-700 text-white"
                        }`}
          >
            {loading ? "⏳ Tracking..." : "Track Order"}
          </button>
        </div>

        {/* TRACKING TIMELINE */}
        {trackingActive && orderStatus && (
          <div className="mt-10 animate-[slideUp_0.6s_ease-out_forwards]">
            
            <div className="flex justify-between relative mb-8">
              {statusOptions.map((step, index) => (
                <div key={index} className="flex flex-col items-center relative">
                  <div
                    className={`w-14 h-14 flex items-center justify-center rounded-full 
                                transition-all duration-500 shadow-md
                                ${
                                  index <= statusIndex
                                    ? "bg-green-600 text-white scale-110"
                                    : "bg-gray-200 text-gray-600"
                                }`}
                  >
                    {step.icon}
                  </div>

                  <p
                    className={`mt-2 text-sm font-semibold ${
                      index <= statusIndex ? "text-green-700" : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </p>

                  {index < statusOptions.length - 1 && (
                    <div
                      className="absolute top-7 left-full h-1 w-20 rounded-full"
                      style={{
                        backgroundColor:
                          index < statusIndex ? "#22c55e" : "#d1d5db",
                      }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="w-full bg-gray-300 h-3 rounded-full shadow-inner">
              <div
                className="h-3 bg-green-500 rounded-full transition-all duration-700"
                style={{
                  width: `${(statusIndex / (statusOptions.length - 1)) * 100}%`,
                }}
              />
            </div>

            <p className="text-center mt-6 text-lg text-gray-700">
              Current Status:{" "}
              <span className="text-green-600 font-bold">{orderStatus}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Track;
