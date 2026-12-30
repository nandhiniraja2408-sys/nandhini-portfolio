import { ArrowUp, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <span className="font-display" style={{ fontWeight: 700, fontSize: "1rem" }}>
            Nandhini <span className="gradient-text">R.</span>
          </span>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
            Aspiring Data Analyst &middot; B.Tech AI &amp; DS
          </p>
        </div>

        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          &copy; {new Date().getFullYear()} Nandhini Raja. All rights reserved.
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <a
            href={profile.linkedIn}
            target="_blank"
            rel="noreferrer"
            className="btn btn-glass"
            style={{ padding: "0.5rem" }}
            aria-label="LinkedIn profile"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="btn btn-glass"
            style={{ padding: "0.5rem" }}
            aria-label="Send email"
          >
            <Mail size={16} />
          </a>
          <a
            href="#home"
            className="btn btn-glass"
            style={{ padding: "0.5rem 0.75rem", fontSize: "0.78rem" }}
            aria-label="Back to top"
          >
            <ArrowUp size={15} /> Top
          </a>
        </div>
      </div>
    </footer>
  );
}
