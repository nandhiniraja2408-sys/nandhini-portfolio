import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experiences } from "../data/portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">04 / Internship Experience</span>
          <div className="section-header-row">
            <h2 className="section-title">
              Learning by <span className="gradient-text">Building</span>
            </h2>
            <p className="section-subtitle">
              Hands-on internships across cloud computing, full-stack web
              development, and Python programming.
            </p>
          </div>
        </div>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              className="glass-card timeline-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "0.65rem" }}>
                <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--violet-300)" }}>
                  EXPERIENCE / {exp.index}
                </span>
                <span className="pill-tag pill-tag-accent" style={{ fontSize: "0.74rem", padding: "0.3rem 0.7rem" }}>
                  <Briefcase size={12} /> {exp.type}
                </span>
              </div>

              <h3 className="font-display" style={{ fontSize: "1.28rem", fontWeight: 600 }}>
                {exp.role}
              </h3>
              <p style={{ marginTop: "0.25rem", fontSize: "0.95rem", color: "var(--violet-300)", fontWeight: 500 }}>
                {exp.organization}
              </p>
              <p style={{ marginTop: "0.75rem", fontSize: "0.92rem", color: "var(--text-secondary)", maxWidth: "740px" }}>
                {exp.summary}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1.1rem" }}>
                {exp.highlights.map((item) => (
                  <span key={item} className="pill-tag" style={{ fontSize: "0.74rem" }}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
