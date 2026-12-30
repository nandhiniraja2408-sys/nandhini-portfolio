import { motion } from "framer-motion";
import { ArrowRight, FastForward, Sparkles } from "lucide-react";
import profilePhoto from "../assets/nandhini-profile.jpg";

export default function WelcomeIntro({ onEnter }) {
  return (
    <motion.div
      className="welcome-overlay"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.02,
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome intro screen"
    >
      <div className="welcome-ambient-glow" aria-hidden="true" />
      <div className="welcome-grid-bg" aria-hidden="true" />

      <button
        type="button"
        className="welcome-skip-btn"
        onClick={onEnter}
      >
        Skip <FastForward size={14} />
      </button>

      <div className="welcome-center-stack">
        {/* 1. Centered Original Profile Photo with Smooth Fade-in & Zoom */}
        <motion.div
          className="welcome-photo-wrap"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="welcome-photo-halo"
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.97, 1.04, 0.97] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="welcome-photo-ring">
            <img
              src={profilePhoto}
              alt="Nandhini R."
              className="welcome-photo-img"
            />
          </div>
        </motion.div>

        {/* 2. Welcome Typography Reveal */}
        <motion.div
          className="welcome-text-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="welcome-kicker font-mono">
            <Sparkles size={13} /> PORTFOLIO
          </span>
          <h1 className="welcome-title">
            Hi, I&apos;m <span className="gradient-text">Nandhini!</span>
          </h1>
          <p className="welcome-subtitle">Welcome to My Portfolio</p>
        </motion.div>

        {/* 3. Enter My Portfolio Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="btn btn-primary welcome-enter-btn"
            onClick={onEnter}
          >
            Enter My Portfolio <ArrowRight size={17} />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
