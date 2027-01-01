import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { NAV_ITEMS, RESUME } from '../data/resume';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: '#fff', fontFamily: 'var(--font-display)' }}>
            {RESUME.name}
          </strong>{' '}
          <span style={{ color: 'var(--crimson-400)' }}>//</span> 3D Red &amp; Black Portfolio ·
          Built with React &amp; Three.js
        </div>

        <div className="footer-links">
          {NAV_ITEMS.slice(0, 5).map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
          <a href={RESUME.resumePdfUrl} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a href={RESUME.githubProfile} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href={RESUME.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href="#hero" className="icon-btn" aria-label="Back to top" title="Back to top">
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
