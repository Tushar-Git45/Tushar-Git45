import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { RESUME } from '../data/resume';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownload?: () => void;
}

export default function ResumeModal({ open, onClose, onDownload }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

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
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="resume-modal"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
                <a
                  href={RESUME.resumePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <ExternalLink size={14} /> Open Tab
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
              <iframe
                src={`${RESUME.resumePdfUrl}#view=FitH`}
                title={`${RESUME.name} Resume PDF`}
                className="resume-pdf-frame"
              />
            </div>

            <div className="resume-modal-footer">
              <span>Previewing original PDF · Use Open Tab or Download if your browser blocks inline PDFs.</span>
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
