import { motion } from "framer-motion";
import data from "../data/portfolioData";

function Projects() {
  return (
    <motion.section
      className="section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2>Projects</h2>
      <div className="projects">
        {data.projects.map(project => (
          <div key={project.title} className="card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <small>{project.tech}</small>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;  // ✅ Make sure this line exists
