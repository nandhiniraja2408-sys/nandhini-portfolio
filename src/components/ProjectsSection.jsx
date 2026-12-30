import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Database,
  Layers,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { projects } from "../data/portfolioData";

const categories = ["All", "AI & ML", "Data Analytics", "Full Stack"];

function ProjectMiniVisual({ id }) {
  if (id === "skill-gap") {
    return (
      <div style={{ width: "100%", maxWidth: "300px", background: "rgba(8,6,14,0.85)", border: "1px solid rgba(168,85,247,0.25)", borderRadius: "12px", padding: "0.9rem" }}>
        <div className="font-mono" style={{ fontSize: "0.62rem", color: "var(--violet-300)", marginBottom: "0.6rem" }}>
          SKILL MATCH MATRIX
        </div>
        {[
          ["Python & Pandas", "94% MATCH", "#34d399"],
          ["SQL Queries", "89% MATCH", "#34d399"],
          ["Power BI", "GAP DETECTED", "#f472b6"],
        ].map(([label, status, color]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", paddingBlock: "0.3rem", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <span style={{ color: "var(--text-secondary)" }}>{label}</span>
            <span className="font-mono" style={{ fontSize: "0.65rem", color }}>{status}</span>
          </div>
        ))}
      </div>
    );
  }

  if (id === "lip-reading") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
        <div style={{ padding: "0.7rem 0.9rem", borderRadius: "10px", border: "1px solid rgba(168,85,247,0.3)", background: "rgba(147,51,234,0.12)", fontSize: "0.7rem" }} className="font-mono">
          VIDEO FRAMES
        </div>
        <ArrowRight size={16} style={{ color: "var(--violet-300)" }} />
        <div style={{ width: "54px", height: "54px", borderRadius: "50%", display: "grid", placeItems: "center", border: "1px solid rgba(232,121,249,0.4)", background: "rgba(232,121,249,0.12)" }}>
          <BrainCircuit size={24} style={{ color: "var(--fuchsia-400)" }} />
        </div>
        <ArrowRight size={16} style={{ color: "var(--violet-300)" }} />
        <div style={{ padding: "0.7rem 0.9rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(8,6,14,0.85)", fontSize: "0.72rem" }} className="font-mono">
          &ldquo;text&rdquo;
        </div>
      </div>
    );
  }

  if (id === "profit-shield") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <div style={{ width: "68px", height: "68px", borderRadius: "50%", border: "1px solid rgba(168,85,247,0.4)", display: "grid", placeItems: "center", background: "rgba(147,51,234,0.14)" }}>
          <ShieldAlert size={28} style={{ color: "var(--violet-300)" }} />
        </div>
        <div style={{ display: "grid", gap: "0.4rem" }}>
          <span className="pill-tag pill-tag-accent font-mono" style={{ fontSize: "0.66rem" }}>CHURN RISK: LOW</span>
          <span className="pill-tag font-mono" style={{ fontSize: "0.66rem" }}>EARLY WARNING ACTIVE</span>
        </div>
      </div>
    );
  }

  if (id === "sales-dashboard") {
    const bars = [42, 65, 52, 86, 68, 95, 76];
    return (
      <div style={{ width: "100%", maxWidth: "290px", background: "rgba(8,6,14,0.85)", border: "1px solid rgba(168,85,247,0.22)", borderRadius: "12px", padding: "0.9rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.65rem" }}>
          <span className="font-mono" style={{ fontSize: "0.62rem", color: "var(--text-muted)" }}>REVENUE GROWTH</span>
          <BarChart3 size={14} style={{ color: "var(--violet-300)" }} />
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "0.45rem", height: "72px" }}>
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h}%`,
                borderRadius: "4px 4px 0 0",
                background: i % 2 === 0 ? "linear-gradient(180deg, #c084fc, #7c3aed)" : "linear-gradient(180deg, #e879f9, #9333ea)",
                opacity: 0.88,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <div style={{ width: "62px", height: "62px", borderRadius: "14px", border: "1px solid rgba(168,85,247,0.35)", display: "grid", placeItems: "center", background: "rgba(147,51,234,0.14)" }}>
        <Layers size={26} style={{ color: "var(--violet-300)" }} />
      </div>
      <ArrowRight size={16} style={{ color: "var(--text-muted)" }} />
      <div style={{ width: "62px", height: "62px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.12)", display: "grid", placeItems: "center", background: "rgba(8,6,14,0.85)" }}>
        <Database size={24} style={{ color: "var(--fuchsia-400)" }} />
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">05 / Projects</span>
          <div className="section-header-row">
            <div>
              <h2 className="section-title">
                Featured <span className="gradient-text">Work</span>
              </h2>
              <p className="section-subtitle" style={{ marginTop: "0.65rem" }}>
                Applied projects in data analytics, machine learning, computer
                vision, and full-stack development.
              </p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`filter-tab ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                className="glass-card project-card"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <div className="project-visual">
                  <ProjectMiniVisual id={project.id} />
                </div>

                <div className="project-body">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                    <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                      PROJECT / {project.number}
                    </span>
                    <span className="pill-tag pill-tag-accent font-mono" style={{ fontSize: "0.68rem", padding: "0.24rem 0.6rem" }}>
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display" style={{ fontSize: "1.3rem", fontWeight: 600 }}>
                    {project.name}
                  </h3>
                  <p style={{ marginTop: "0.55rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                    {project.description}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginTop: "1.15rem" }}>
                    {project.technologies.map((tech) => (
                      <span key={tech} className="pill-tag" style={{ fontSize: "0.72rem", padding: "0.3rem 0.65rem" }}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <button
                      type="button"
                      className="btn btn-glass"
                      style={{ padding: "0.55rem 1rem", fontSize: "0.82rem" }}
                      onClick={() => setSelectedProject(project)}
                    >
                      View Case Study <ArrowRight size={15} />
                    </button>
                    <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--violet-300)", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                      <Sparkles size={13} /> Details
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                <div>
                  <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--violet-300)" }}>
                    PROJECT / {selectedProject.number} &middot; {selectedProject.category.toUpperCase()}
                  </span>
                  <h3 id="modal-project-title" className="font-display" style={{ fontSize: "1.65rem", fontWeight: 700, marginTop: "0.4rem" }}>
                    {selectedProject.name}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--violet-300)", marginTop: "0.2rem" }}>
                    {selectedProject.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "10px",
                    padding: "0.45rem",
                    cursor: "pointer",
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <p style={{ marginTop: "1.1rem", fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                {selectedProject.description}
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1.4rem", paddingTop: "1.25rem", borderTop: "1px solid var(--border-subtle)" }}>
                <div>
                  <h4 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                    Problem Statement
                  </h4>
                  <p style={{ fontSize: "0.87rem", color: "var(--text-secondary)" }}>
                    {selectedProject.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.4rem" }}>
                    Solution Approach
                  </h4>
                  <p style={{ fontSize: "0.87rem", color: "var(--text-secondary)" }}>
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div style={{ marginTop: "1.35rem" }}>
                <h4 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.65rem" }}>
                  Key Features
                </h4>
                <ul style={{ display: "grid", gap: "0.5rem" }}>
                  {selectedProject.features.map((feat) => (
                    <li key={feat} style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                      <CheckCircle2 size={16} style={{ color: "var(--violet-300)", flexShrink: 0 }} />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: "1.4rem", paddingTop: "1.15rem", borderTop: "1px solid var(--border-subtle)" }}>
                <h4 className="font-display" style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.6rem" }}>
                  Technologies Used
                </h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="pill-tag pill-tag-accent" style={{ fontSize: "0.75rem" }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
