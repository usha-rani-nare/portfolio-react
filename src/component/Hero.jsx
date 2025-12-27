import { motion } from "framer-motion";
import data from "../data/portfolioData";

function Hero() {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h1>{data.name}</h1>
      <h3>{data.role}</h3>
      <p>{data.summary}</p>
    </motion.section>
  );
}

export default Hero;

