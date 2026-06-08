import "../Style/Footer.css";
import {
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <div className="footer-logo">
            MA
          </div>

          <h3>Mohsin Ali</h3>

          <p>
            Business Analyst • Power BI Developer •
            Excel Automation Specialist
          </p>
        </div>

        <div className="footer-links">

          <h4>Quick Links</h4>

          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

        <div className="footer-contact">

          <h4>Contact</h4>

          <p>mohsin@example.com</p>
          <p>Pakistan</p>

          <div className="footer-socials">

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="mailto:mohsin@example.com"
            >
              <FaEnvelope />
            </a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Mohsin Ali.
          All Rights Reserved.
        </p>

        <a href="#home" className="scroll-top">
          <FaArrowUp />
        </a>

      </div>

    </footer>
  );
}