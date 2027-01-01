import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, RESUME } from '../data/resume';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export default function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <motion.div className="scroll-progress-bar" style={{ scaleX: smoothProgress }} />
        <div className="container navbar-inner">
          <a href="#hero" className="brand-mark" aria-label="Tushar Srivastava Home">
            <span className="brand-emblem">TS</span>
            <span>
              Tushar<span className="brand-sub">.data</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm nav-resume-btn"
              onClick={onOpenResume}
            >
              <FileText size={14} /> Resume
            </button>
            <a
              href={RESUME.githubProfile}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github size={17} />
            </a>
            <a
              href={RESUME.linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="mobile-drawer-resume"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
            >
              <FileText size={15} /> View / Download Resume
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
