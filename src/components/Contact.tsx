import "../styles/Contact.css";
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2>Be Part of the Change</h2>

        <div className="contact-divider"></div>

        <p>
          Every act of kindness creates a ripple of
          positive impact. Join us in building a more
          compassionate and empowered society.
        </p>

        <div className="social-links">
          <a
            href="https://www.instagram.com/sri.astra.association/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
            <span>@sri.astra.association</span>
          </a>

          <a href="mailto:info@sriastra.org">
            <FaEnvelope />
            <span>Email</span>
          </a>

          <a href="tel:+919999999999">
            <FaPhone />
            <span>Call Us</span>
          </a>
        </div>

        <div className="footer-text">
          लोकाः समस्ताः सुखिनो भवन्तु
          <br />
          May all beings everywhere be happy and free.
          <br />
          <br />
          © 2026 Sri Astra. All Rights Reserved.
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;