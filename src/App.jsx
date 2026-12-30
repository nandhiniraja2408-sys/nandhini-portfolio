import { useCallback, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import WelcomeIntro from "./components/WelcomeIntro";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import EducationSection from "./components/EducationSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const SESSION_KEY = "portfolio_welcome_seen";

export default function App() {
  const [showWelcome, setShowWelcome] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== "true";
    } catch {
      return true;
    }
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleEnterPortfolio = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Ignore storage errors in restricted environments
    }
    setShowWelcome(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="ambient-backdrop" aria-hidden="true">
          <div className="ambient-grid" />
        </div>

        <AnimatePresence>
          {showWelcome && <WelcomeIntro onEnter={handleEnterPortfolio} />}
        </AnimatePresence>

        <motion.div className="scroll-progress" style={{ scaleX }} />

        <motion.div
          initial={false}
          animate={{ opacity: showWelcome ? 0 : 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <Navbar />

          <main>
            <HeroSection />
            <AboutSection />
            <EducationSection />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <CertificationsSection />
            <ContactSection />
          </main>

          <Footer />
        </motion.div>
      </div>
    </MotionConfig>
  );
}
