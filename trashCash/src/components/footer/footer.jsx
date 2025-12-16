import React from "react";
import logo from "../../assets/logo.png";
import { FaTwitter, FaFacebookF, FaLinkedinIn, FaLeaf } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0b3d2e] via-[#064a37] to-[#053627] text-[#E9EFEC] pt-5 pb-8 mt-20">

      {/* TOP GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 px-6 
                      animate-[fadeIn_1s_ease-out_forwards]">

        {/* LOGO & SOCIAL */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Trash Cash Logo" className="h-16 drop-shadow-lg" />
          </div>

          <p className="text-sm opacity-90 leading-relaxed">
            Turning waste into wealth while building a greener tomorrow.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-4">
            {[FaTwitter, FaFacebookF, FaLinkedinIn].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="p-3 bg-white/10 backdrop-blur-md rounded-full text-[#E9EFEC] 
                           hover:bg-green-400 hover:text-[#053627] transition-all shadow-lg"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* SUPPORT */}
        <FooterColumn
          title="Support"
          links={["Weekly Demos", "Contact Us", "Report a Bug", "Request a Feature"]}
        />

        {/* ABOUT */}
        <FooterColumn
          title="About"
          links={["Donate", "Careers", "Blog", "Privacy Policy"]}
        />

        {/* HELP */}
        <FooterColumn
          title="Help"
          links={["Help Center", "Information", "Community", "Creator Programme"]}
        />
      </div>

      {/* BOTTOM COPYRIGHT */}
      <div className="mt-16 border-t border-white/20 pt-4 text-center text-sm flex justify-center items-center gap-2 opacity-80">
        <FaLeaf className="text-green-400" />  
        <span>© 2024 TrashCash – All Rights Reserved</span>
      </div>
    </footer>
  );
};

/* REUSABLE COLUMN COMPONENT */
const FooterColumn = ({ title, links }) => (
  <div className="animate-[slideUp_1s_ease-out_forwards]">
    <h4 className="font-bold mb-4 text-lg flex items-center gap-2">
      <FaLeaf className="text-green-400" /> {title}
    </h4>

    <ul className="space-y-2">
      {links.map((link, i) => (
        <li key={i}>
          <a
            href="#"
            className="text-sm opacity-90 hover:text-white hover:opacity-100 transition-all"
          >
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default Footer;
