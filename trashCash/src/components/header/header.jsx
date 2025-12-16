import React, { useState, useEffect } from "react";
import logo from "../../assets/logo.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Wallet } from "lucide-react";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  /* ===============================
     AUTH STATE
  =============================== */
  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, [location.pathname]); // 🔁 update on route change

  const logout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const linkStyle =
    "relative px-1 text-gray-700 font-medium transition-all duration-300 hover:text-green-600 " +
    "after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-green-600 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="w-full backdrop-blur-md bg-white/70 shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* LOGO */}
        <div
          className="flex items-center space-x-2 cursor-pointer hover:scale-105 transition-transform"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="TrashCash" className="h-16 w-auto" />
        </div>

        {/* ================= DESKTOP MENU ================= */}
        <nav className="hidden md:flex space-x-8 items-center">
          <Link to="/home" className={linkStyle}>Home</Link>
          <Link to="/about" className={linkStyle}>About</Link>
          <Link to="/scrap_rate" className={linkStyle}>Scrap Rate</Link>
          <Link to="/schidule_pickup" className={linkStyle}>Trash Pickup</Link>
          <Link to="/track" className={linkStyle}>Check My Pickup</Link>
          <Link to="/tbbdetails" className={linkStyle}>Trash Before Burn</Link>

        

          {/* AUTH BUTTON */}
          {isLoggedIn ? (
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md transition-all"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-md transition-all"
            >
              Login
            </button>
          )}
        </nav>

        {/* ================= MOBILE TOGGLE ================= */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {open && (
        <div className="md:hidden bg-white/95 shadow-xl border-t border-gray-200 animate-slideDown">
          <nav className="flex flex-col px-6 py-4 space-y-4">

            <Link to="/home" className={linkStyle} onClick={() => setOpen(false)}>Home</Link>
            <Link to="/about" className={linkStyle} onClick={() => setOpen(false)}>About</Link>
            <Link to="/scrap_rate" className={linkStyle} onClick={() => setOpen(false)}>Scrap Rate</Link>
            <Link to="/schidule_pickup" className={linkStyle} onClick={() => setOpen(false)}>Trash Pickup</Link>
            <Link to="/track" className={linkStyle} onClick={() => setOpen(false)}>Check My Pickup</Link>
            <Link to="/tbbdetails" className={linkStyle} onClick={() => setOpen(false)}>Trash Before Burn</Link>

            
            {/* AUTH */}
            {isLoggedIn ? (
              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  navigate("/login");
                  setOpen(false);
                }}
                className="bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
              >
                Login
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
