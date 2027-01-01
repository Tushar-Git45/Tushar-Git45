import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { RESUME } from '../data/resume';
import Tilt3DCard from './Tilt3DCard';

interface ContactSectionProps {
  onToast: (message: string) => void;
  onOpenResume: () => void;
}

export default function ContactSection({ onToast, onOpenResume }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      onToast(`${label} copied to clipboard`);
    } catch {
      onToast(`Unable to copy ${label}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${name.trim() ? ` from ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      `Hi Tushar,\n\n${message.trim() || 'I would love to connect regarding Data Analytics / Data Engineering opportunities.'}\n\nBest regards,\n${name.trim() || 'Hiring Team'}${email.trim() ? `\n${email.trim()}` : ''}`
    );
    window.location.href = `mailto:${RESUME.email}?subject=${subject}&body=${body}`;
    onToast('Opening your email client with the draft');
  };

  const copyDraft = async () => {
    const draft = `To: ${RESUME.email}\nSubject: Portfolio Inquiry${name.trim() ? ` from ${name.trim()}` : ''}\n\nHi Tushar,\n\n${message.trim() || 'I would love to connect regarding Data Analytics / Data Engineering opportunities.'}\n\nBest regards,\n${name.trim() || 'Hiring Team'}${email.trim() ? `\n${email.trim()}` : ''}`;
    await copyText(draft, 'Message draft');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">
            <span className="dot" /> 06 // Get In Touch
          </span>
          <h2 className="section-title">
            Let&apos;s Build Reliable <span className="accent">Data Systems</span>
          </h2>
          <p className="section-desc">
            Seeking entry-level opportunities in Data Analytics and Data Engineering. Reach out
            directly via email, phone, LinkedIn, or GitHub.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <Tilt3DCard disableTilt>
              <div className="card-pad">
                <div className="card-label">
                  <Mail size={14} /> Direct Channels
                </div>
                <div className="contact-list">
                  <div className="contact-row">
                    <div className="contact-row-main">
                      <span className="contact-row-icon">
                        <Mail size={18} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="contact-row-label">Email</div>
                        <a href={`mailto:${RESUME.email}`} className="contact-row-value">
                          {RESUME.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => copyText(RESUME.email, 'Email')}
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      <Copy size={15} />
                    </button>
                  </div>

                  <div className="contact-row">
                    <div className="contact-row-main">
                      <span className="contact-row-icon">
                        <Phone size={18} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="contact-row-label">Phone</div>
                        <a href={`tel:${RESUME.phone.replace(/\s+/g, '')}`} className="contact-row-value">
                          {RESUME.phone}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => copyText(RESUME.phone, 'Phone number')}
                      aria-label="Copy phone number"
                      title="Copy phone"
                    >
                      <Copy size={15} />
                    </button>
                  </div>

                  <div className="contact-row">
                    <div className="contact-row-main">
                      <span className="contact-row-icon">
                        <MapPin size={18} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="contact-row-label">Location</div>
                        <div className="contact-row-value">{RESUME.location}</div>
                      </div>
                    </div>
                  </div>

                  <div className="contact-row resume-contact-row">
                    <div className="contact-row-main">
                      <span className="contact-row-icon">
                        <FileText size={18} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="contact-row-label">Resume PDF</div>
                        <div className="contact-row-value">{RESUME.resumeFileName}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.45rem', flexShrink: 0 }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={onOpenResume}
                      >
                        View
                      </button>
                      <a
                        href={RESUME.resumePdfUrl}
                        download={RESUME.resumeFileName}
                        className="icon-btn"
                        aria-label="Download resume PDF"
                        title="Download PDF"
                        onClick={() => onToast('Downloading resume PDF')}
                      >
                        <Download size={15} />
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.35rem' }}>
                    <a
                      href={RESUME.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Linkedin size={15} /> LinkedIn <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={RESUME.githubProfile}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={15} /> GitHub <ArrowUpRight size={14} />
                    </a>
                  </div>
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
            <Tilt3DCard disableTilt>
              <div className="card-pad">
                <div className="card-label">
                  <Send size={14} /> Compose Message
                </div>
                <form className="form-grid" onSubmit={handleSubmit}>
                  <div className="field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Recruiter / Hiring Manager"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">Your Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      placeholder="Share details about the role, team, or project..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: '0.2rem' }}>
                    <button type="submit" className="btn btn-primary btn-sm">
                      <Send size={14} /> Open in Email App
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={copyDraft}>
                      <Copy size={14} /> Copy Draft
                    </button>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    100% client-side — opens your default mail client or copies the draft directly.
                  </span>
                </form>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
