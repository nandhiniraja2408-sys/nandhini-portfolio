import { motion } from "framer-motion";
import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { educationList } from "../data/portfolioData";

export default function EducationSection() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">02 / Education</span>
          <div className="section-header-row">
            <h2 className="section-title">
              Academic <span className="gradient-text">Foundation</span>
            </h2>
            <p className="section-subtitle">
              Structured coursework in Artificial Intelligence, Data Science,
              and modern computing.
            </p>
          </div>
        </div>

        {educationList.map((edu) => (
          <motion.article
            key={edu.degree}
            className="glass-card education-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <div className="education-top">
              <div>
                <span className="pill-tag pill-tag-accent font-mono" style={{ fontSize: "0.72rem", marginBottom: "0.9rem" }}>
                  <GraduationCap size={14} /> {edu.status} &middot; {edu.period}
                </span>
                <h3 className="font-display" style={{ fontSize: "clamp(1.35rem, 2.5vw, 1.85rem)", fontWeight: 700 }}>
                  {edu.degree}
                </h3>
                <p style={{ marginTop: "0.4rem", fontSize: "1.02rem", color: "var(--violet-300)", fontWeight: 500 }}>
                  {edu.institution}
                </p>
              </div>

              <div className="pill-tag" style={{ fontSize: "0.8rem" }}>
                <MapPin size={14} style={{ color: "var(--violet-300)" }} />
                {edu.location}
              </div>
            </div>

            <p style={{ marginTop: "1.15rem", maxWidth: "740px", fontSize: "0.95rem", color: "var(--text-secondary)" }}>
              {edu.description}
            </p>

            <div className="coursework-list">
              {edu.coursework.map((course) => (
                <span key={course} className="pill-tag">
                  <BookOpen size={13} style={{ color: "var(--violet-300)" }} />
                  {course}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
