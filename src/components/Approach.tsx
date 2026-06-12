import "../styles/Approach.css";
import { motion } from "framer-motion";

const Approach = () => {
  return (
    <section className="approach" id="approach">
      <motion.div
        className="approach-header"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2>Our Approach</h2>

        <div className="approach-divider"></div>

        <p className="approach-subtitle">
          We believe meaningful change begins with compassion,
          grows through collective effort, and flourishes through
          sustainable action.
        </p>
      </motion.div>

      <div className="approach-grid">
        <motion.div
          className="approach-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <span className="card-number">01</span>

          <h3>Serve</h3>

          <p>
            We identify genuine community needs and
            extend support through service-driven initiatives.
          </p>
        </motion.div>

        <motion.div
          className="approach-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <span className="card-number">02</span>

          <h3>Empower</h3>

          <p>
            We create opportunities that enable individuals
            and families to build a stronger future.
          </p>
        </motion.div>

        <motion.div
          className="approach-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <span className="card-number">03</span>

          <h3>Transform</h3>

          <p>
            We focus on long-term impact by fostering
            sustainable growth and collective well-being.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Approach;