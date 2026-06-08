import "../Style/Experience.css";
import {
  FaChartBar,
  FaFileExcel,
  FaPalette,
  FaBriefcase,
} from "react-icons/fa";

export default function Experience() {
  const experiences = [
    {
      icon: <FaPalette />,
      year: "2020 - 2022",
      title: "Graphic Designer & Video Editor",
      description:
        "Worked on branding, social media content, promotional designs, and video editing projects for various clients.",
    },

    {
      icon: <FaFileExcel />,
      year: "2022 - Present",
      title: "Excel Automation Specialist",
      description:
        "Developed spreadsheets, automated reports, KPI trackers, inventory systems, and business reporting solutions.",
    },

    {
      icon: <FaChartBar />,
      year: "2023 - Present",
      title: "Power BI Dashboard Developer",
      description:
        "Designed interactive dashboards, data visualizations, and business intelligence reports for decision-making.",
    },

    {
      icon: <FaBriefcase />,
      year: "2024 - Present",
      title: "Business Analytics & Financial Reporting",
      description:
        "Analyzed business performance, prepared financial reports, and supported data-driven business strategies.",
    },
  ];

  return (
    <section className="experience" id="experience">

      <div className="section-header">
        <span>MY JOURNEY</span>
        <h2>Experience & Growth</h2>
      </div>

      <div className="timeline">

        {experiences.map((item, index) => (
          <div className="timeline-item" key={index}>

            <div className="timeline-icon">
              {item.icon}
            </div>

            <div className="timeline-content">

              <span className="timeline-year">
                {item.year}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}