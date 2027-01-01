import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { NAV_ITEMS } from './data/resume';
import Scene3D from './components/Scene3D';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [pulseTrigger, setPulseTrigger] = useState<number>(0);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const ids = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Scene3D pulseTrigger={pulseTrigger} />
        <div className="scene-vignette" aria-hidden="true" />
        <div className="ambient-grid-overlay" aria-hidden="true" />
        <CursorGlow />

        <div className="content-layer">
          <Navbar activeSection={activeSection} onOpenResume={() => setResumeOpen(true)} />
          <main>
            <Hero
              onPulse={() => setPulseTrigger((p) => p + 1)}
              onOpenResume={() => setResumeOpen(true)}
              onResumeDownload={() => showToast('Downloading resume PDF')}
            />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
            <CertificationsSection />
            <ContactSection
              onToast={showToast}
              onOpenResume={() => setResumeOpen(true)}
            />
          </main>
          <Footer />
        </div>

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onDownload={() => showToast('Downloading resume PDF')}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.22 }}
            >
              <Check size={16} color="#ff4757" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
