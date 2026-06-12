import "../styles/Loader.css";
import ganesha from "../assets/ganesha.png";
import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="loader">
      <motion.h2
        className="loader-sri"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Sri
      </motion.h2>

      <motion.h1
        className="loader-astra"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        ASTRA
      </motion.h1>

      <motion.img
        src={ganesha}
        alt="Ganesha"
        className="loader-ganesha"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />

      <motion.div
        className="loader-line"
        initial={{ width: 0 }}
        animate={{ width: "150px" }}
        transition={{ duration: 2 }}
      />
    </div>
  );
};

export default Loader;