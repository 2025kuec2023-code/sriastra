import "../styles/About.css";
import helpingHands from "../assets/helping-hands.png";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-image"
        initial={{ x: -80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <img
          src={helpingHands}
          alt="Helping Hands"
          className="about-img"
        />
      </motion.div>

      <motion.div
        className="about-content"
        initial={{ x: 80, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2>About Us</h2>

        <div className="about-divider"></div>

        <p className="about-quote">
          "सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः"
        </p>

        <p className="about-description">
          Sri Astra is dedicated to fostering positive social change through
          compassion, service, education, and community empowerment. We strive
          to uplift individuals and families by creating opportunities,
          supporting meaningful initiatives, and encouraging collective growth.
        </p>

        <div className="about-highlights">
          <div className="highlight-card">
            <h3>Our Mission</h3>
            <p>
              To serve society through impactful initiatives that empower
              communities and promote sustainable development.
            </p>
          </div>

          <div className="highlight-card">
            <h3>Our Vision</h3>
            <p>
              To build a compassionate and empowered society where every
              individual has the opportunity to thrive.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;