import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { RESUME } from '../data/resume';
import Tilt3DCard from './Tilt3DCard';

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">
            <span className="dot" /> 05 // Credentials
          </span>
          <h2 className="section-title">
            Verified <span className="accent">Certifications</span>
          </h2>
          <p className="section-desc">
            Practical training credentials covering large-dataset interpretation, statistical
            analysis, and Python data pipeline development.
          </p>
        </motion.div>

        <div className="certs-grid">
          {RESUME.certifications.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Tilt3DCard maxTilt={5}>
                <div className="card-pad">
                  <div className="cert-icon-wrap">
                    {idx === 0 ? <Award size={22} /> : <ShieldCheck size={22} />}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: 'var(--crimson-400)',
                      marginBottom: '0.45rem',
                    }}
                  >
                    {cert.issuer}
                  </div>
                  <h3 className="card-heading">{cert.title}</h3>
                  <p className="card-body" style={{ marginBottom: '1.25rem' }}>
                    Focus: {cert.focus}
                  </p>
                  <div className="chip-row">
                    {cert.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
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
