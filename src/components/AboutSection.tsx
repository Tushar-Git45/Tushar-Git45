import { motion } from 'framer-motion';
import {
  BarChart3,
  Cpu,
  Database,
  Filter,
  GraduationCap,
  ShieldCheck,
  User,
} from 'lucide-react';
import { RESUME } from '../data/resume';
import Tilt3DCard from './Tilt3DCard';

const PIPELINE_STEPS = [
  { num: '01', title: 'Extract', sub: 'SQL & raw dataset ingestion', icon: Database },
  { num: '02', title: 'Clean', sub: 'Pandas preprocessing & ETL', icon: Filter },
  { num: '03', title: 'Validate', sub: 'YAML rules & anomaly checks', icon: ShieldCheck },
  { num: '04', title: 'Model', sub: 'Random Forest & Logistic Reg.', icon: Cpu },
  { num: '05', title: 'Visualize', sub: 'Power BI, Tableau & Streamlit', icon: BarChart3 },
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">
            <span className="dot" /> 01 // Profile &amp; Education
          </span>
          <h2 className="section-title">
            Engineering Reliable <span className="accent">Data Workflows</span>
          </h2>
          <p className="section-desc">
            From raw retail transactions to structured DuckDB tables and predictive ML insights.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <Tilt3DCard maxTilt={5}>
              <div className="card-pad">
                <div className="card-label">
                  <User size={14} /> Professional Summary
                </div>
                <h3 className="card-heading">Data Analytics &amp; Engineering Focus</h3>
                <p className="card-body">{RESUME.summary}</p>
                <div className="chip-row" style={{ marginTop: '1.4rem' }}>
                  <span className="chip chip-crimson">SQL Extraction</span>
                  <span className="chip chip-crimson">Python ETL</span>
                  <span className="chip">Data Quality Monitoring</span>
                  <span className="chip">Anomaly Detection</span>
                  <span className="chip">Workflow Automation</span>
                  <span className="chip">Dashboard Development</span>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <Tilt3DCard maxTilt={6}>
              <div className="card-pad">
                <div className="card-label">
                  <GraduationCap size={15} /> Education
                </div>
                <h3 className="card-heading">{RESUME.education.institution}</h3>
                <div className="edu-meta">
                  <span className="edu-degree">{RESUME.education.degree}</span>
                  <span className="edu-year">
                    Expected Graduation: {RESUME.education.expectedGraduation}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--text-muted)',
                    marginBottom: '0.65rem',
                  }}
                >
                  Relevant Coursework
                </p>
                <div className="chip-row">
                  {RESUME.education.coursework.map((course) => (
                    <span key={course} className="chip">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>

        <motion.div
          className="pipeline-strip"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          {PIPELINE_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="pipeline-node">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span className="pipeline-step-num">STAGE {step.num}</span>
                  <Icon size={15} color="#ff4757" />
                </div>
                <div className="pipeline-step-title">{step.title}</div>
                <div className="pipeline-step-sub">{step.sub}</div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
