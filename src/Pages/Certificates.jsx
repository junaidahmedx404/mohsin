import "../Style/Certificates.css";
import {
  FaCertificate,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function Certifications() {
  const certifications = [
    {
      title: "Power BI for Data Analytics",
      issuer: "Microsoft Learn",
      year: "2025",
      link: "#",
    },

    {
      title: "Advanced Microsoft Excel",
      issuer: "Coursera",
      year: "2025",
      link: "#",
    },

    {
      title: "Business Analytics Fundamentals",
      issuer: "Google",
      year: "2024",
      link: "#",
    },

    {
      title: "Financial Accounting",
      issuer: "HP LIFE",
      year: "2024",
      link: "#",
    },

    {
      title: "Digital Marketing",
      issuer: "Google",
      year: "2024",
      link: "#",
    },

    {
      title: "Leadership & Communication",
      issuer: "HP LIFE",
      year: "2024",
      link: "#",
    },
  ];

  return (
    <section
      className="certifications"
      id="certifications"
    >
      <div className="section-header">
        <span>ACHIEVEMENTS</span>
        <h2>Certifications</h2>
      </div>

      <div className="certifications-grid">

        {certifications.map((cert, index) => (
          <div
            className="certificate-card"
            key={index}
          >

            <div className="certificate-icon">
              <FaCertificate />
            </div>

            <div className="certificate-content">

              <span>{cert.year}</span>

              <h3>{cert.title}</h3>

              <p>{cert.issuer}</p>

            </div>

            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="certificate-link"
            >
              <FaExternalLinkAlt />
            </a>

          </div>
        ))}

      </div>
    </section>
  );
}