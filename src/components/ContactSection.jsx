import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { profile } from "../data/portfolioData";

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState("");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [statusMessage, setStatusMessage] = useState("");

  const copyValue = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      setCopiedField("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    setStatusMessage("Opening your email client with your message ready to send.");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">07 / Contact</span>
          <h2 className="section-title">
            Let&apos;s build something{" "}
            <span className="gradient-text">meaningful.</span>
          </h2>
        </div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <p style={{ fontSize: "0.98rem", color: "var(--text-secondary)", maxWidth: "460px" }}>
              I&apos;m actively looking for Data Analytics and AI/ML internships,
              collaborative projects, and entry-level opportunities. Reach out
              directly or send a quick message using the form.
            </p>

            <div className="contact-info-list">
              <div className="glass-card contact-info-card">
                <a
                  href={`mailto:${profile.email}`}
                  style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}
                >
                  <div className="chip-icon">
                    <Mail size={17} />
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                      EMAIL
                    </div>
                    <div style={{ fontSize: "0.92rem", fontWeight: 500 }}>
                      {profile.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  className="btn btn-glass"
                  style={{ padding: "0.45rem 0.7rem", fontSize: "0.75rem" }}
                  onClick={() => copyValue("email", profile.email)}
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? <Check size={14} /> : <Copy size={14} />}
                  {copiedField === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="glass-card contact-info-card">
                <a
                  href={`tel:${profile.rawPhone}`}
                  style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}
                >
                  <div className="chip-icon">
                    <Phone size={17} />
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                      PHONE
                    </div>
                    <div style={{ fontSize: "0.92rem", fontWeight: 500 }}>
                      {profile.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  className="btn btn-glass"
                  style={{ padding: "0.45rem 0.7rem", fontSize: "0.75rem" }}
                  onClick={() => copyValue("phone", profile.rawPhone)}
                  aria-label="Copy phone number"
                >
                  {copiedField === "phone" ? <Check size={14} /> : <Copy size={14} />}
                  {copiedField === "phone" ? "Copied" : "Copy"}
                </button>
              </div>

              <a
                href={profile.linkedIn}
                target="_blank"
                rel="noreferrer"
                className="glass-card contact-info-card"
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                  <div className="chip-icon">
                    <Linkedin size={17} />
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>
                      LINKEDIN
                    </div>
                    <div style={{ fontSize: "0.92rem", fontWeight: 500 }}>
                      Connect with Nandhini R.
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} style={{ color: "var(--violet-300)" }} />
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="glass-card contact-form-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-display" style={{ fontSize: "1.3rem", fontWeight: 600, marginBottom: "0.35rem" }}>
              Send a Message
            </h3>
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", marginBottom: "1.35rem" }}>
              Fill out the details below to compose an email directly.
            </p>

            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                className="form-input"
                placeholder="Enter your name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                className="form-input"
                placeholder="you@example.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                className="form-textarea"
                placeholder="Tell me about an opportunity or project..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              Send Message <Send size={16} />
            </button>

            {statusMessage && (
              <p role="status" style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--violet-300)", textAlign: "center" }}>
                {statusMessage}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
