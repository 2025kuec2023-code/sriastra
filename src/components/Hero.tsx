import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import "../styles/Hero.css";
import ganesha from "../assets/ganesha.png";

const Hero = () => {
    const { scrollY } = useScroll();

const ganeshaY = useTransform(
  scrollY,
  [0, 500],
  [0, 120]
);
  return (
    <section className="hero" id="home">
      <motion.h2
        className="sri"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Sri
      </motion.h2>

      <motion.h1
        className="astra"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, delay: 0.3 }}
      >
        ASTRA
      </motion.h1>

      <motion.img
  src={ganesha}
  alt="Lord Ganesha"
  className="ganesha"
  style={{ y: ganeshaY }}
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 2, delay: 1 }}
/>

      <motion.div
        className="shloka"
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <p>
          परोपकाराय फलन्ति वृक्षाः परोपकाराय वहन्ति नद्यः ।
        </p>

        <p>
          परोपकाराय दुहन्ति गावः परोपकारार्थमिदं शरीरम् ॥
        </p>
      </motion.div>

      <div className="underline"></div>
    </section>
  );
};

export default Hero;