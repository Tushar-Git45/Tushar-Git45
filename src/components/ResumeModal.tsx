import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { RESUME } from '../data/resume';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownload?: () => void;
}

export default function ResumeModal({ open, onClose, onDownload }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'sheet' | 'pdf'>('sheet');

  useEffect(() => {
    if (!open) return;

    setViewMode('sheet');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const datasentinel = RESUME.projects[0];
  const transport = RESUME.projects[1];
  const internship = RESUME.experience[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="resume-modal"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal-header">
              <div className="resume-modal-title-group">
                <span className="resume-modal-icon" aria-hidden="true">
                  <FileText size={16} />
                </span>
                <div>
                  <h2 id="resume-modal-title" className="resume-modal-title">
                    {RESUME.name} — Resume
                  </h2>
                  <p className="resume-modal-subtitle">{RESUME.resumeFileName}</p>
                </div>
              </div>

              <div className="resume-modal-actions">
                <div className="model-switcher" aria-label="Resume preview format">
                  <button
                    type="button"
                    className={`model-tab ${viewMode === 'sheet' ? 'active' : ''}`}
                    onClick={() => setViewMode('sheet')}
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    className={`model-tab ${viewMode === 'pdf' ? 'active' : ''}`}
                    onClick={() => setViewMode('pdf')}
                  >
                    Raw PDF
                  </button>
                </div>
                <a
                  href={RESUME.resumePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <ExternalLink size={14} /> Open PDF
                </a>
                <a
                  href={RESUME.resumePdfUrl}
                  download={RESUME.resumeFileName}
                  className="btn btn-primary btn-sm"
                  onClick={onDownload}
                >
                  <Download size={14} /> Download PDF
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  title="Close (Esc)"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="resume-modal-body">
              {viewMode === 'sheet' ? (
                <div className="resume-sheet-scroll">
                  <article className="resume-sheet" aria-label="Resume document preview">
                    <header className="rs-header">
                      <h3 className="rs-name">{RESUME.name}</h3>
                      <p className="rs-contact">
                        <a href={`mailto:${RESUME.email}`}>{RESUME.email}</a>
                        <span>|</span>
                        <a href={`tel:${RESUME.phone.replace(/\s+/g, '')}`}>{RESUME.phone}</a>
                        <span>|</span>
                        <span>{RESUME.location}</span>
                        <span>|</span>
                        <a href={RESUME.linkedin} target="_blank" rel="noreferrer">
                          {RESUME.linkedin}
                        </a>
                      </p>
                    </header>

                    <section className="rs-section">
                      <h4 className="rs-heading">SUMMARY</h4>
                      <p className="rs-text">{RESUME.summary}</p>
                    </section>

                    <section className="rs-section">
                      <h4 className="rs-heading">EDUCATION</h4>
                      <div className="rs-row">
                        <strong>{RESUME.education.institution}</strong>
                        <span className="rs-meta">
                          Expected Graduation: {RESUME.education.expectedGraduation}
                        </span>
                      </div>
                      <p className="rs-italic">{RESUME.education.degree}</p>
                      <p className="rs-text">
                        <strong>Relevant Coursework:</strong>{' '}
                        {RESUME.education.coursework.join(', ')}.
                      </p>
                    </section>

                    <section className="rs-section">
                      <h4 className="rs-heading">INTERNSHIP/TRAINING</h4>
                      <div className="rs-row">
                        <strong>
                          {internship.company} | {internship.mode}
                        </strong>
                        <span className="rs-meta">May 2025 - July 2025</span>
                      </div>
                      <p className="rs-italic">{internship.role}</p>
                      <ul className="rs-list">
                        {internship.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </section>

                    <section className="rs-section">
                      <h4 className="rs-heading">PROJECTS</h4>

                      <div className="rs-subblock">
                        <p className="rs-project-title">
                          <strong>{datasentinel.title} - {datasentinel.subtitle}</strong>
                        </p>
                        <p className="rs-italic">{datasentinel.stack.join(', ')}</p>
                        {datasentinel.githubUrl && (
                          <p className="rs-text">
                            <strong>GitHub:</strong>{' '}
                            <a href={datasentinel.githubUrl} target="_blank" rel="noreferrer">
                              {datasentinel.githubUrl}
                            </a>
                          </p>
                        )}
                        <ul className="rs-list">
                          {datasentinel.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rs-subblock">
                        <p className="rs-project-title">
                          <strong>{transport.title}</strong>
                        </p>
                        <p className="rs-italic">{transport.stack.join(', ')}</p>
                        <ul className="rs-list">
                          {transport.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </section>

                    <section className="rs-section">
                      <h4 className="rs-heading">TECHNICAL SKILLS</h4>
                      <ul className="rs-list rs-compact">
                        {RESUME.skills.map((group) => (
                          <li key={group.id}>
                            <strong>{group.label}:</strong> {group.items.join(', ')}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="rs-section">
                      <h4 className="rs-heading">CERTIFICATIONS</h4>
                      <ul className="rs-list rs-compact">
                        <li>
                          Data Analytics Job Simulation - Deloitte Australia (large-dataset
                          interpretation, insight communication)
                        </li>
                        <li>
                          Data Science Certification - LaunchED Global (statistical analysis, data
                          pipeline development, Python)
                        </li>
                      </ul>
                    </section>
                  </article>
                </div>
              ) : (
                <iframe
                  src={`${RESUME.resumePdfUrl}#view=FitH`}
                  title={`${RESUME.name} Resume PDF`}
                  className="resume-pdf-frame"
                />
              )}
            </div>

            <div className="resume-modal-footer">
              <span>Original PDF attached verbatim · Click Open PDF or Download PDF for the native file.</span>
              <a
                href={RESUME.resumePdfUrl}
                download={RESUME.resumeFileName}
                className="resume-inline-link"
                onClick={onDownload}
              >
                Save {RESUME.resumeFileName}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
