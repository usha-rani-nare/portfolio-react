import { motion } from "framer-motion";
import data from "../data/portfolioData";

function Contact() {
  return (
    <motion.section
      className="section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2>Contact</h2>
      <p>Email: {data.email}</p>

      {/* Resume Download Button */}
      <a
        href="/resume.docx"
        download
        style={{
          display: "inline-block",
          marginTop: "15px",
          padding: "10px 20px",
          backgroundColor: "#2563eb",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none"
        }}
      >
        Download Resume
      </a>
    </motion.section>
  );
}

export default Contact;

<form
  action="https://formspree.io/f/yourFormID" // Replace with your Formspree ID
  method="POST"
  style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}
>
  <input type="text" name="name" placeholder="Your Name" required style={{ padding: "10px" }} />
  <input type="email" name="email" placeholder="Your Email" required style={{ padding: "10px" }} />
  <textarea name="message" placeholder="Your Message" required style={{ padding: "10px" }} />
  <button type="submit" style={{ padding: "10px 20px", backgroundColor: "#2563eb", color: "#fff", border: "none", borderRadius: "8px" }}>
    Send Message
  </button>
</form>


