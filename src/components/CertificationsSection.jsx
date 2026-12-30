import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "../data/portfolioData";

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">06 / Certifications</span>
          <div className="section-header-row">
            <h2 className="section-title">
              Verified <span className="gradient-text">Credentials</span>
            </h2>
            <p className="section-subtitle">
              Continuous learning through industry simulations, university
              coursework, and cloud certifications.
            </p>
          </div>
        </div>

        <div className="certs-grid">
          {certifications.map((cert, idx) => (
            <motion.article
              key={`${cert.provider}-${cert.name}`}
              className="glass-card cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <div className="chip-icon">
                    <Award size={18} />
                  </div>
                  <span className="pill-tag pill-tag-accent font-mono" style={{ fontSize: "0.68rem", padding: "0.25rem 0.6rem" }}>
                    {cert.tag}
                  </span>
                </div>
                <p className="font-mono" style={{ fontSize: "0.72rem", color: "var(--violet-300)", textTransform: "uppercase" }}>
                  {cert.provider}
                </p>
                <h3 className="font-display" style={{ fontSize: "1.08rem", fontWeight: 600, marginTop: "0.4rem", lineHeight: 1.35 }}>
                  {cert.name}
                </h3>
              </div>

              <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-muted)", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)" }}>
                CREDENTIAL &middot; 0{idx + 1}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
