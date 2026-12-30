import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";
import profilePhoto from "../assets/nandhini-profile.jpg";
import { profile } from "../data/portfolioData";
import { downloadResume } from "../utils/resume";

export default function HeroSection() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    downloadResume();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="status-pill"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <span className="status-dot" />
            <span>{profile.availability}</span>
          </motion.div>

          <motion.h1
            className="hero-greeting"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">Nandhini R!</span>
          </motion.h1>

          <motion.p
            className="hero-role"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            {profile.role}
          </motion.p>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            &ldquo;Turning Data Into{" "}
            <span className="font-serif-italic" style={{ color: "#e9d5ff", fontSize: "1.12em" }}>
              Meaningful Insights
            </span>
            .&rdquo;
          </motion.p>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleDownload}
            >
              {downloaded ? <Check size={17} /> : <Download size={17} />}
              {downloaded ? "Resume Downloaded" : "Download Resume"}
            </button>

            <a href="#projects" className="btn btn-glass">
              Explore Projects <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.div
            className="hero-meta-strip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.54 }}
          >
            <span className="hero-meta-item">
              <MapPin size={15} style={{ color: "var(--violet-300)" }} />
              {profile.location}
            </span>
            <span className="hero-meta-item font-mono" style={{ fontSize: "0.78rem" }}>
              B.Tech AI &amp; DS &middot; 2024–2028
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="portrait-stage"
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="portrait-glow"
            animate={{ opacity: [0.75, 1, 0.75], scale: [0.98, 1.03, 0.98] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            className="floating-chip floating-chip-top"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="chip-icon">
              <BarChart3 size={17} />
            </div>
            <div>
              <div style={{ fontSize: "0.78rem", fontWeight: 700 }}>Data Analytics</div>
              <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--text-muted)" }}>
                SQL &middot; Python &middot; Power BI
              </div>
            </div>
          </motion.div>

          <motion.div
            className="portrait-frame"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="portrait-inner">
              <img
                src={profilePhoto}
                alt="Nandhini R — Aspiring Data Analyst and AI & DS Student"
                className="portrait-img"
              />
              <div className="portrait-overlay">
                <div>
                  <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--violet-300)", letterSpacing: "0.1em" }}>
                    PORTFOLIO / 2026
                  </div>
                  <div className="font-display" style={{ fontSize: "1.05rem", fontWeight: 600 }}>
                    Nandhini Raja
                  </div>
                </div>
                <span className="pill-tag pill-tag-accent font-mono" style={{ fontSize: "0.68rem", padding: "0.3rem 0.6rem" }}>
                  AI &amp; DS
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="floating-chip floating-chip-bottom"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="chip-icon">
              <Sparkles size={17} />
            </div>
            <div>
              <div style={{ fontSize: "0.78rem", fontWeight: 700 }}>5+ Projects</div>
              <div className="font-mono" style={{ fontSize: "0.66rem", color: "var(--text-muted)" }}>
                ML &middot; Vision &middot; BI
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
