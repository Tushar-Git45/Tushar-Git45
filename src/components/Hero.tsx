import { motion } from 'framer-motion';
import { ArrowRight, Download, FileText, Radio, Sparkles } from 'lucide-react';
import { RESUME } from '../data/resume';

interface HeroProps {
  onPulse: () => void;
  onOpenResume: () => void;
  onResumeDownload: () => void;
}

export default function Hero({ onPulse, onOpenResume, onResumeDownload }: HeroProps) {
  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <motion.div
            className="status-badge"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="pulse" />
            <span>Open to Entry-Level Data Analytics &amp; Engineering Roles</span>
          </motion.div>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            {RESUME.firstName}
            <span className="crimson-line">{RESUME.lastName}</span>
          </motion.h1>

          <motion.div
            className="hero-role"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <span>Data Analytics</span>
            <span className="sep">/</span>
            <span>Data Engineering</span>
            <span className="sep">/</span>
            <span>B.E. CSE &apos;27</span>
          </motion.div>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            {RESUME.tagline} Building Python ETL pipelines, SQL-driven validation workflows,
            DuckDB dashboards, and predictive ML models from Chandigarh University.
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a href="#projects" className="btn btn-primary" onClick={onPulse}>
              Explore Projects <ArrowRight size={17} />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <FileText size={16} /> View Resume
            </button>
            <a
              href={RESUME.resumePdfUrl}
              download={RESUME.resumeFileName}
              className="btn btn-secondary"
              onClick={onResumeDownload}
            >
              <Download size={16} /> Download PDF
            </a>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38 }}
          >
            <div className="hero-stat">
              <div className="hero-stat-value">
                541,909
              </div>
              <div className="hero-stat-label">Records Validated</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">
                2027<span> · BE</span>
              </div>
              <div className="hero-stat-label">CSE Undergraduate</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">
                2<span> Models</span>
              </div>
              <div className="hero-stat-label">RF · Logistic Reg.</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual-hint"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.34 }}
        >
          <div className="telemetry-panel">
            <div className="telemetry-header">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Radio size={12} /> LIVE CORE TELEMETRY
              </span>
              <span>WEBGL 3D</span>
            </div>
            <div className="telemetry-row">
              <span>BASE</span>
              <strong>{RESUME.location}</strong>
            </div>
            <div className="telemetry-row">
              <span>PRIMARY</span>
              <strong>Python · SQL · DuckDB</strong>
            </div>
            <div className="telemetry-row">
              <span>INTERNSHIP</span>
              <strong>LaunchED Global</strong>
            </div>
            <div className="telemetry-row">
              <span>DEGREE</span>
              <strong style={{ color: '#ff4757' }}>B.E. CSE (2027)</strong>
            </div>
            <button
              type="button"
              onClick={onPulse}
              className="telemetry-hint"
              style={{ width: '100%', textAlign: 'left' }}
            >
              <Sparkles size={12} />
              <span>Move cursor to tilt · Click to pulse core</span>
            </button>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll to About">
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
        <span>Scroll</span>
      </a>
    </section>
  );
}
