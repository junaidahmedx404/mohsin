import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "../Style/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Certifications", link: "#certifications" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <>
      <nav className="navbar">

        <a href="#home" className="logo">
          <div className="logo-box">
            MA
          </div>
        </a>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((item, index) => (
            <li key={index}>
              <a
                href={item.link}
                onClick={() => setMenuOpen(false)}
              >
                {item.name}
              </a>
            </li>
          ))}

          <li>
            <a
              href="/Mohsin_Ali_Resume.pdf"
              className="resume-btn"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Resume
            </a>
          </li>
        </ul>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </nav>

      {menuOpen && (
        <div
          className="nav-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}