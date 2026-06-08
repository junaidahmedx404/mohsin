import "../Style/Projects.css";

import project1 from "../assets/Screenshot (50).png";
import project2 from "../assets/Screenshot (50).png";
import project3 from "../assets/Screenshot (50).png";
import project4 from "../assets/Screenshot (50).png";

export default function Projects() {
  const projects = [
    {
      image: project1,
      title: "Sales Performance Dashboard",
      category: "Power BI",
      description:
        "Interactive dashboard analyzing revenue, profit margins, customer behavior, and sales trends.",
      github: "#",
      demo: "#",
    },

    {
      image: project2,
      title: "Financial Reporting Dashboard",
      category: "Excel Analytics",
      description:
        "Automated financial reporting system with KPI tracking, income statements, and business insights.",
      github: "#",
      demo: "#",
    },

    {
      image: project3,
      title: "Inventory Management System",
      category: "Excel Automation",
      description:
        "Inventory tracking solution with automated calculations, stock alerts, and reporting.",
      github: "#",
      demo: "#",
    },

    {
      image: project4,
      title: "HR Analytics Dashboard",
      category: "Power BI",
      description:
        "Employee performance, attendance tracking, and workforce analytics dashboard.",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="section-header">
        <span>PORTFOLIO</span>
        <h2>Featured Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-overlay">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              </div>
            </div>

            <div className="project-content">
              <span>{project.category}</span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}