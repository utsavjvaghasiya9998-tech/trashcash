import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../assets/plastic_bottal_img.png";
import img2 from "../assets/plastic_bottal_img2.png";

// React Icons
import { FaLeaf, FaRecycle, FaTruck, FaMoneyBillWave, FaMapMarkedAlt } from "react-icons/fa";

/* ============================
   COUNTER HOOK
=============================== */
function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const start = useRef(null);

  useEffect(() => {
    const step = (timestamp) => {
      if (!start.current) start.current = timestamp;
      const progress = timestamp - start.current;
      const percent = Math.min(progress / duration, 1);
      setCount(Math.floor(percent * target));
      if (percent < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target, duration]);

  return count;
}

/* ============================
   SCROLL REVEAL HOOK
=============================== */
function useReveal() {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return [ref, visible];
}

/* ============================
   MAIN APP
=============================== */
function App() {
  return (
    <div className="bg-[#f1f8f3] min-h-screen font-sans">
      <MainSection />
      <StatsSection />
      <FeaturesSection />
      <CardSection />
    </div>
  );
}

/* ============================
   HERO SECTION
=============================== */
function MainSection() {
  const navigate = useNavigate();
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={`pt-16 px-6 md:px-20 text-center transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <h1 className="font-extrabold text-4xl md:text-6xl text-[#0b3d2e] leading-snug drop-shadow-sm">
        Transform <span className="text-[#2ecc71]">Waste</span> Into{" "}
        <span className="text-[#27ae60]">Worth</span> ♻
      </h1>

      <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
        Join the recycling movement! Turn your trash into money and contribute to a greener world.
      </p>

      {/* CTA BUTTON */}
      <div className="mt-10 flex justify-center">
        <button
          onClick={() => navigate("/signup")}
          className="group px-8 py-3 rounded-xl bg-[#2ecc71] text-white text-xl font-semibold shadow-lg 
                     hover:bg-[#27ae60] hover:shadow-green-400 transition-all duration-300 flex items-center gap-2"
        >
          Get Started
        </button>
      </div>

      {/* Floating Tags */}
      <div className="flex justify-center gap-4 mt-8">
        <Tag icon={<FaRecycle />} text="100% Recycling" />
        <Tag icon={<FaTruck />} text="Free Pickup" />
        <Tag icon={<FaMoneyBillWave />} text="Instant Payouts" />
      </div>
    </section>
  );
}

function Tag({ icon, text }) {
  return (
    <span className="px-4 py-2 bg-white rounded-full shadow-md text-gray-700 border border-[#a3e635] text-sm flex items-center gap-2">
      {icon} {text}
    </span>
  );
}

/* ============================
   STATS SECTION
=============================== */
function StatsSection() {
  const count1 = useCounter(18000);
  const count2 = useCounter(12000);
  const count3 = useCounter(550);

  return (
    <section className="mt-20 px-6 md:px-20 text-center">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StatBox number={count1} label="KG Waste Recycled" />
        <StatBox number={count2} label="Happy Users" />
        <StatBox number={count3} label="Pickup Locations" />
      </div>
    </section>
  );
}

function StatBox({ number, label }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-xl border border-[#2ecc71] hover:scale-105 transition-all duration-300">
      <h2 className="text-4xl font-bold text-[#0b3d2e]">{number}+</h2>
      <p className="text-gray-700 mt-1">{label}</p>
    </div>
  );
}

/* ============================
   FEATURE SECTION (React Icons)
=============================== */
function FeaturesSection() {
  const features = [
    { icon: <FaRecycle className="text-4xl text-[#2ecc71]" />, text: "Eco-Friendly Recycling" },
    { icon: <FaTruck className="text-4xl text-[#2ecc71]" />, text: "Fast Pickup Service" },
    { icon: <FaMoneyBillWave className="text-4xl text-[#2ecc71]" />, text: "Instant Cash Rewards" },
    { icon: <FaMapMarkedAlt className="text-4xl text-[#2ecc71]" />, text: "Track Pickup in Real-Time" },
  ];

  return (
    <section className="mt-20 px-6 md:px-20">
      <h2 className="text-3xl font-bold text-center text-[#0b3d2e] mb-10">
        Why Choose TrashCash?
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {features.map((f, i) => (
          <div
            key={i}
            className="bg-white shadow-lg p-5 rounded-xl border border-[#a3e635] hover:shadow-green-300 
                       transition-all duration-300 hover:-translate-y-2 flex flex-col items-center"
          >
            {f.icon}
            <p className="mt-2 text-gray-700 font-medium">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
/* ============================
   CARD SECTION (Improved UI)
=============================== */
function CardSection() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={`py-16 px-6 md:px-20 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">

        <GradientCard
          title="Recycle Right"
          subtitle="Earn Rewards Every Time"
        />

        <ImageCard img={img1} />

        <ImageCard img={img2} />

        <GradientCard
          title="Save the Planet"
          subtitle="Turn Waste Into Value"
        />

      </div>
    </section>
  );
}

/* ============================
   GRADIENT CARD (Eco Theme)
=============================== */
function GradientCard({ title, subtitle }) {
  return (
    <div className="bg-gradient-to-br from-[#0b3d2e] via-[#2ecc71] to-[#a3e635] 
                    text-white p-6 rounded-xl shadow-xl flex justify-center flex-col
                    hover:scale-105 transition-transform duration-300">

      <h3 className="text-2xl font-bold text-center leading-tight drop-shadow-md">
        {title}
      </h3>

      <p className="text-center mt-2 text-sm opacity-90 tracking-wide">
        {subtitle}
      </p>
    </div>
  );
}

/* ============================
   IMAGE CARD (Eco Theme)
=============================== */
function ImageCard({ img, label }) {
  return (
    <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-xl 
                    hover:scale-105 transition-all duration-300 cursor-pointer">

      <img src={img} className="w-full h-full object-cover" alt="recycle" />

      {/* Eco overlay */}
      <div className="absolute inset-0 bg-[#0b3d2e]/30"></div>

    </div>
  );
}


export default App;
