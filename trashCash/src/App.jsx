import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/footer/footer";
import Header from "./components/header/header";
import Landing from "./pages/landpage";
import SignupPage from "./pages/signup_page";
import Home from "./pages/Home_page";
import About from "./pages/about";
import Schidule_pickup from "./pages/schidule_pickup";
import Scrap_detail from "./pages/scrap_details";
import Track from "./pages/track";
import Tbbdetails from "./pages/Tbbdetails";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Router>
        <div className="bg-slate-50 font-sans min-h-screen flex flex-col">
          <Header />

          <Routes>
            {/* PUBLIC ROUTES */}
            <Route path="/" element={<Landing />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/schidule_pickup" element={<Schidule_pickup />} />
            <Route path="/scrap_rate" element={<Scrap_detail />} />
            <Route path="/track" element={<Track />} />
            <Route path="/tbbdetails" element={<Tbbdetails />} />

          </Routes>

          <Footer />
        </div>
      </Router>
    </>
  );
}

export default App;
