import React, { useState } from "react";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("Home");
  const links = ["Home", "About", "Portfolio", "Contact"];

  return (
    <nav className="bg-blue-900 shadow-md">
      <ul className="flex justify-center space-x-10 py-4">
        {links.map((link) => (
          <li
            key={link}
            onClick={() => setActiveLink(link)}
            className={`cursor-pointer font-bold transition transform hover:scale-110 hover:text-yellow-400 ${
              activeLink === link ? "text-yellow-300" : "text-white"
            }`}
          >
            {link}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
