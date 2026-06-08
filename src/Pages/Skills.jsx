import "../Style/Skills.css";

export default function Skills() {
  const skills = [
    {
      name: "Microsoft Excel",
      percentage: 95,
    },
    {
      name: "Power BI",
      percentage: 90,
    },
    {
      name: "Business Analytics",
      percentage: 92,
    },
    {
      name: "Financial Reporting",
      percentage: 88,
    },
    {
      name: "Data Visualization",
      percentage: 90,
    },
    {
      name: "Graphic Design",
      percentage: 85,
    },
  ];

  return (
    <section className="skills" id="skills">

      <div className="section-header">
        <span>MY EXPERTISE</span>
        <h2>Skills & Technologies</h2>
      </div>

      <div className="skills-container">

        <div className="skills-left">

          <h3>Core Competencies</h3>

          {skills.map((skill, index) => (
            <div className="skill" key={index}>

              <div className="skill-info">
                <span>{skill.name}</span>
                <span>{skill.percentage}%</span>
              </div>

              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{
                    width: `${skill.percentage}%`,
                  }}
                ></div>
              </div>

            </div>
          ))}

        </div>

        <div className="skills-right">

          <div className="skill-card">
            <h4>Analytics</h4>

            <ul>
              <li>Business Analytics</li>
              <li>Data Analysis</li>
              <li>KPI Reporting</li>
              <li>Data Visualization</li>
            </ul>
          </div>

          <div className="skill-card">
            <h4>Tools</h4>

            <ul>
              <li>Microsoft Excel</li>
              <li>Power BI</li>
              <li>Google Sheets</li>
              <li>MS Office</li>
            </ul>
          </div>

          <div className="skill-card">
            <h4>Business</h4>

            <ul>
              <li>Financial Reporting</li>
              <li>Marketing</li>
              <li>Accounting</li>
              <li>Business Strategy</li>
            </ul>
          </div>

          <div className="skill-card">
            <h4>Creative</h4>

            <ul>
              <li>Graphic Design</li>
              <li>Video Editing</li>
              <li>Brand Identity</li>
              <li>Content Creation</li>
            </ul>
          </div>

        </div>

      </div>

    </section>
  );
}