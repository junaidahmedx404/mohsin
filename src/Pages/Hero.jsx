import "../Style/Hero.css";
import profileImage from "../assets/Profile.jpeg";

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <span className="hero-tag">
          DATA • ANALYTICS • BUSINESS INTELLIGENCE
        </span>

        <h1 className="hero-title">
          Mohsin <span>Ali</span>
        </h1>

        <h2 className="hero-subtitle">
          Business Analyst | Power BI Developer
          <br />
          Excel Automation Specialist
        </h2>

        <p className="hero-description">
          Focused BBA student passionate about transforming
          raw data into meaningful business insights.
          Experienced in Excel Automation, Power BI Dashboards,
          Financial Reporting, and Data Analytics to support
          smarter decision-making.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>

          <a
            href="/Mohsin_Ali_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Download Resume
          </a>
        </div>

      </div>

      <div className="hero-image">

        <div className="hero-glow"></div>

        <img
          src={profileImage}
          alt="Mohsin Ali"
        />

      </div>

    </section>
  );
}