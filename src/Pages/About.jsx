import "../Style/About.css";
import {
  FaChartLine,
  FaDatabase,
  FaBriefcase,
  FaLightbulb,
} from "react-icons/fa";

export default function About() {
  return (
    <section className="about" id="about">

      <div className="section-header">
        <span>ABOUT ME</span>
        <h2>Turning Data Into Decisions</h2>
      </div>

      <div className="about-container">

        <div className="about-left">

          <h3>Who Am I?</h3>

          <p>
            I am a BBA student with a strong interest in
            Business Analytics, Financial Reporting,
            Data Visualization, and Business Intelligence.
            My goal is to help businesses transform raw
            information into actionable insights through
            Excel Automation, Power BI Dashboards, and
            analytical decision-making.
          </p>

          <p>
            Alongside my academic journey, I have worked
            on dashboard development, financial reports,
            inventory tracking systems, and analytical
            business projects that strengthened my
            practical understanding of data-driven
            management.
          </p>

        </div>

        <div className="about-right">

          <div className="stat-card">
            <h3>4+</h3>
            <span>Years of Learning & Practice</span>
          </div>

          <div className="stat-card">
            <h3>20+</h3>
            <span>Analytics Projects</span>
          </div>

          <div className="stat-card">
            <h3>10+</h3>
            <span>Power BI Dashboards</span>
          </div>

          <div className="stat-card">
            <h3>6+</h3>
            <span>Professional Certifications</span>
          </div>

        </div>

      </div>

      <div className="focus-grid">

        <div className="focus-card">
          <FaChartLine />
          <h4>Business Analytics</h4>
          <p>
            Data-driven insights for better
            decision-making.
          </p>
        </div>

        <div className="focus-card">
          <FaDatabase />
          <h4>Power BI & Excel</h4>
          <p>
            Interactive dashboards and automation
            solutions.
          </p>
        </div>

        <div className="focus-card">
          <FaBriefcase />
          <h4>Financial Reporting</h4>
          <p>
            Income statements, cashflows, and
            performance reports.
          </p>
        </div>

        <div className="focus-card">
          <FaLightbulb />
          <h4>Problem Solving</h4>
          <p>
            Turning complex data into meaningful
            business strategies.
          </p>
        </div>

      </div>

    </section>
  );
}