import React, { useState } from "react";
import logo from "../../assets/logo.png";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // optional icons (install: npm i lucide-react)

function Header2_0() {
  const [open, setOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `px-3 py-2 transition-all duration-200 
     hover:text-green-600 
     ${isActive ? "text-green-600 font-semibold" : "text-gray-800"}`;

  return (
    <header className="w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={logo} alt="TrashCash" className="h-16 w-auto" />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          <NavLink to="" className={linkStyle}>
            About
          </NavLink>
          <NavLink to="scrap_rate.html" className={linkStyle}>
            Scrap Rate
          </NavLink>
          <NavLink to="#" className={linkStyle}>
            Help Center
          </NavLink>
          <NavLink to="#" className={linkStyle}>
            Trash Before Burn
          </NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
          <nav className="flex flex-col space-y-2 px-4 py-4">
            <NavLink to="" onClick={() => setOpen(false)} className={linkStyle}>
              About
            </NavLink>
            <NavLink
              to="scrap_rate.html"
              onClick={() => setOpen(false)}
              className={linkStyle}
            >
              Scrap Rate
            </NavLink>
            <NavLink
              to="#"
              onClick={() => setOpen(false)}
              className={linkStyle}
            >
              Help Center
            </NavLink>
            <NavLink
              to="#"
              onClick={() => setOpen(false)}
              className={linkStyle}
            >
              Trash Before Burn
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header2_0;
