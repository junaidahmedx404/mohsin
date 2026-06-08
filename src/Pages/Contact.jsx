import "../Style/Contact.css";
import {
  FaEnvelope,
  FaLinkedin,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="section-header">
        <span>GET IN TOUCH</span>
        <h2>Let's Work Together</h2>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Ready to Transform Data Into Insights?</h3>

          <p>
            I'm always open to discussing business analytics,
            dashboard development, Excel automation,
            freelance opportunities, and professional
            collaborations.
          </p>

          <div className="info-card">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <span>mohsin@example.com</span>
            </div>
          </div>

          <div className="info-card">
            <FaLinkedin />
            <div>
              <h4>LinkedIn</h4>
              <span>
                linkedin.com/in/mohsinali
              </span>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <span>+92 XXX XXXXXXX</span>
            </div>
          </div>

          <div className="info-card">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <span>Pakistan</span>
            </div>
          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Tell me about your project..."
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}