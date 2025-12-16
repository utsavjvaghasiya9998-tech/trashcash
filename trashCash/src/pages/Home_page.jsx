import React from "react";
import Homepage_svg from "../assets/homepage_svg.svg";
import { useNavigate } from "react-router-dom";
import { FaLeaf } from "react-icons/fa";

function HomePage() {
  const navigate = useNavigate();

  const Schedulepickup = () => {
    navigate("/schidule_pickup");
  };

  const trackPickup = () => {
    navigate("/track");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-100 flex justify-center items-center px-6 py-10">

      <div className="flex flex-wrap md:flex-nowrap gap-16 items-center max-w-6xl w-full animate-[fadeIn_1s_ease-out_forwards]">

        {/* LEFT ILLUSTRATION */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={Homepage_svg}
            alt="Recycle Illustration"
            className="w-full max-w-md drop-shadow-xl animate-[slideUp_0.8s_ease-out_forwards]"
          />
        </div>

        {/* RIGHT CARD */}
        <div
          className="w-full md:w-1/2 bg-white/70 backdrop-blur-xl border border-green-200 
                     shadow-[0_20px_40px_rgba(0,0,0,0.15)] rounded-3xl p-10 
                     animate-[slideUp_1s_ease-out_forwards]"
        >

          {/* TITLE */}
          <h2 className="text-4xl font-extrabold text-[#0b3d2e] mb-6 text-center leading-snug flex justify-center gap-3">
            <FaLeaf className="text-green-600 mt-1" />
            Sell Your Recyclables <br /> Online with Trash Cash!
          </h2>

          {/* BUTTONS */}
          <div className="space-y-5 mt-10">

            <button
              onClick={Schedulepickup}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 
                         rounded-xl font-semibold shadow-md hover:shadow-xl 
                         transition-all duration-300 active:scale-95"
            >
              Schedule Pickup
            </button>

            <button
              onClick={trackPickup}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 
                         rounded-xl font-semibold shadow-md hover:shadow-xl 
                         transition-all duration-300 active:scale-95"
            >
              Check My Pickups
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default HomePage;
