import { motion } from "framer-motion";
import { aboutHighlights } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">01 / About Me</span>
          <h2 className="section-title">
            Curious by nature.{" "}
            <span className="gradient-text">Analytical by design.</span>
          </h2>
        </div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <p className="about-lead">
              I&apos;m drawn to the stories hidden inside raw data — and the
              engineering that turns those signals into clear decisions.
            </p>
            <p className="about-text">
              Currently pursuing a B.Tech in Artificial Intelligence and Data
              Science at Kathir College of Engineering, I focus on bridging
              statistical thinking with practical software tools.
            </p>
            <p className="about-text">
              Whether querying relational databases, designing interactive Power
              BI dashboards, or training machine learning models in Python, my
              goal is consistent: build reliable, human-centered solutions that
              solve real-world problems.
            </p>
          </motion.div>

          <div className="highlights-stack">
            {aboutHighlights.map((item, idx) => (
              <motion.article
                key={item.number}
                className="glass-card highlight-card"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <span className="highlight-num">{item.number}</span>
                <div>
                  <h3 className="font-display" style={{ fontSize: "1.08rem", fontWeight: 600, marginBottom: "0.35rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.89rem", color: "var(--text-secondary)" }}>
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
