import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { skillGroups } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">03 / Technical Skills</span>
          <div className="section-header-row">
            <h2 className="section-title">
              Tools &amp; <span className="gradient-text">Capabilities</span>
            </h2>
            <p className="section-subtitle">
              A balanced stack spanning data analytics, machine learning,
              programming, and cloud platforms.
            </p>
          </div>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              className="glass-card skill-group-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
            >
              <div className="skill-group-header">
                <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                  <Cpu size={18} style={{ color: "var(--violet-300)" }} />
                  <h3 className="font-display" style={{ fontSize: "1.12rem", fontWeight: 600 }}>
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono" style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                  {group.code}
                </span>
              </div>

              <div className="skill-bars">
                {group.skills.map((skill, idx) => (
                  <div key={skill.name}>
                    <div className="skill-row-head">
                      <span style={{ fontWeight: 500 }}>{skill.name}</span>
                      <span className="font-mono" style={{ fontSize: "0.76rem", color: "var(--violet-300)" }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-track">
                      <motion.div
                        className="skill-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.1 + idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
