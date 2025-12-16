import React from "react";
import { FaLeaf, FaRecycle, FaTruckPickup, FaCoins, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion"; // Optional animations (npm install framer-motion)
import AboutImg from "../assets/homepage_svg.svg";

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-emerald-50 to-lime-100 py-16 px-6">

      {/* HEADER SECTION */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-extrabold text-[#0b3d2e] flex justify-center items-center gap-3"
        >
          <FaLeaf className="text-green-600" /> About TrashCash
        </motion.h1>

        <p className="text-gray-700 mt-4 text-lg">
          Turning waste into value while promoting a greener, sustainable India.
        </p>
      </div>

      {/* INTRO SECTION */}
      <div className="max-w-6xl mx-auto flex flex-wrap md:flex-nowrap gap-12 items-center mb-24">
        
        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <img 
            src={AboutImg} 
            alt="About TrashCash" 
            className="w-full max-w-md drop-shadow-xl"
          />
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-3xl font-bold text-[#0b3d2e] mb-4">
            Who We Are
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            TrashCash is a digital recycling platform designed to make waste disposal 
            <span className="font-semibold text-green-700"> easy, transparent, and rewarding</span>.
            We connect households and businesses with verified recycling partners,
            ensuring your trash gets a new life while you earn from it.
          </p>
        </motion.div>
      </div>

      {/* WORKFLOW SECTION */}
      <div className="max-w-6xl mx-auto text-center mb-20">
        <h2 className="text-4xl font-bold text-[#0b3d2e] mb-10">How TrashCash Works</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          
          <WorkflowCard
            icon={<FaRecycle size={35} className="text-green-600" />}
            title="1. Choose Trash Type"
            desc="Select recyclable items such as plastic, metal, e-waste, or organic."
          />

          <WorkflowCard
            icon={<FaTruckPickup size={35} className="text-green-600" />}
            title="2. Schedule Pickup"
            desc="Choose your pickup location and time. Our agent arrives quickly!"
          />

          <WorkflowCard
            icon={<FaCoins size={35} className="text-green-600" />}
            title="3. Get Paid"
            desc="Earn instant money based on the weight and material type."
          />

          <WorkflowCard
            icon={<FaLeaf size={35} className="text-green-600" />}
            title="4. Save the Planet"
            desc="Your waste gets recycled—reducing pollution & supporting sustainability."
          />
        </div>
      </div>

      {/* OUR MISSION + VISION */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        
        <InfoCard
          title="Our Mission"
          icon={<FaLeaf className="text-green-600" size={30} />}
          text="To encourage responsible waste disposal, empower citizens, and build a cleaner environment."
        />

        <InfoCard
          title="Our Vision"
          icon={<FaUsers className="text-green-600" size={30} />}
          text="To become India’s largest recycling network, enabling a sustainable future for every household."
        />
      </div>

      {/* WHY CHOOSE US */}
      <div className="max-w-6xl mx-auto text-center mb-20">
        <h2 className="text-4xl font-bold text-[#0b3d2e] mb-10">Why Choose TrashCash?</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <ChooseCard
            title="Fast Pickup"
            desc="Quick doorstep pickup with trusted agents."
          />

          <ChooseCard
            title="Fair Pricing"
            desc="Best scrap rates updated daily based on market value."
          />

          <ChooseCard
            title="Eco-Friendly"
            desc="Every item collected is recycled responsibly."
          />

        </div>
      </div>

      {/* CTA SECTION */}
      <div className="text-center my-20">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="px-10 py-3 bg-emerald-600 hover:bg-emerald-700 text-white 
                     rounded-xl shadow-lg font-semibold text-lg 
                     transition-all hover:scale-[1.04]"
        >
          Start Recycling With TrashCash
        </button>
      </div>
    </div>
  );
}

/* COMPONENTS ------------------------------------------------------------- */

const WorkflowCard = ({ icon, title, desc }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="bg-white/80 backdrop-blur-md shadow-lg border border-green-200 rounded-2xl p-6"
  >
    <div className="flex justify-center mb-3">{icon}</div>
    <h3 className="text-xl font-bold text-[#0b3d2e]">{title}</h3>
    <p className="text-gray-600 text-sm mt-2">{desc}</p>
  </motion.div>
);

const InfoCard = ({ title, icon, text }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="bg-white/80 backdrop-blur-md shadow-xl border border-green-200 rounded-2xl p-8"
  >
    <div className="flex items-center gap-3 mb-4">
      {icon}
      <h3 className="text-2xl font-bold text-[#0b3d2e]">{title}</h3>
    </div>
    <p className="text-gray-700">{text}</p>
  </motion.div>
);

const ChooseCard = ({ title, desc }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="bg-white/80 backdrop-blur-md shadow-xl border border-green-200 rounded-2xl p-8"
  >
    <h3 className="text-xl font-bold text-[#0b3d2e] mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{desc}</p>
  </motion.div>
);

export default About;
