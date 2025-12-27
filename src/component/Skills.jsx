import { motion } from "framer-motion";
import data from "../data/portfolioData";

function Skills() {
  return (
    <motion.section
      className="section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}    // animate when in viewport
      viewport={{ once: true }}             // animate only once
      transition={{ duration: 0.8 }}
    >
      <h2>Skills</h2>
      <div className="skills">
        {data.skills.map(skill => (
          <span key={skill} className="skill">{skill}</span>
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;

