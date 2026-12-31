import { motion } from 'framer-motion';
import { Briefcase, Calendar, Globe } from 'lucide-react';
import { RESUME } from '../data/resume';
import Tilt3DCard from './Tilt3DCard';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">
            <span className="dot" /> 02 // Internship &amp; Training
          </span>
          <h2 className="section-title">
            Hands-On <span className="accent">Experience</span>
          </h2>
          <p className="section-desc">
            Applying Python analytics, SQL validation, and supervised machine learning in a remote
            data science environment.
          </p>
        </motion.div>

        <div className="timeline">
          {RESUME.experience.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${idx}`}
              style={{ position: 'relative' }}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
            >
              <span className="timeline-node" aria-hidden="true" />
              <Tilt3DCard maxTilt={4}>
                <div className="card-pad">
                  <div className="exp-top">
                    <div>
                      <div className="card-label" style={{ marginBottom: '0.5rem' }}>
                        <Briefcase size={13} /> Data Science Internship
                      </div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <div
                        className="exp-company"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}
                      >
                        <span>{exp.company}</span>
                        <span
                          style={{
                            color: 'var(--text-muted)',
                            fontSize: '0.85rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            fontWeight: 500,
                          }}
                        >
                          <Globe size={13} /> {exp.mode}
                        </span>
                      </div>
                    </div>

                    <div className="exp-period">
                      <Calendar size={14} /> {exp.period}
                    </div>
                  </div>

                  <ul className="bullet-list">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="chip-row">
                    {exp.tools.map((tool) => (
                      <span key={tool} className="chip chip-crimson">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
