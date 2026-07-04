import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "../css/Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { link: "#", name: "HOME" },
    { link: "#", name: "ABOUT US" },
    { link: "#", name: "CARE & SERVICES" },
    { link: "#", name: "PATIENTS & FAMILIES" },
    { link: "#", name: "CONTACT US" },
  ];

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logos">
        <Link to="/">
          <img src="/logo.png" alt="Central Hospital Logo" />
        </Link>
        <li></li>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(true)}
      >
        <Menu size={30} />
      </button>

      {/* Navigation */}
      <ul className={menuOpen ? "nav-list active" : "nav-list"}>
        {/* Mobile Header */}
        <li className="mobile-header">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img src="/logo.png" alt="Central Hospital Logo" />
          </Link>

          <button
            className="close-btn"
            onClick={() => setMenuOpen(false)}
          >
            <X size={30} />
          </button>
        </li>

        {links.map((item, index) => (
          <li key={index}>
            <Link
              to={item.link}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop Button */}
      <div className="btn">
        <a
          href="https://api.whatsapp.com/send/?phone=%2B923373302151&text&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
        >
          Appointment
        </a>
      </div>
    </nav>
  );
};

export default Navbar;