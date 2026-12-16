import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141824]/70 p-2.5 backdrop-blur-sm sm:p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E0E3ED] bg-white shadow-2xl sm:h-[88dvh] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-col gap-3 border-b border-[#ECEEF5] px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 id="resume-modal-title" className="font-display text-xl font-bold tracking-tight text-[#141824] sm:text-2xl">
                {PROFILE.name} — Resume
              </h3>
              <p className="text-xs text-[#52586A]">
                Computer Engineering · Full-Stack Developer
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCDFE9] bg-white text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6] sm:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#DCDFE9] bg-[#FAF9F6] px-4 py-2 text-xs font-semibold text-[#141824] transition-colors hover:border-[#2348D6] sm:flex-initial whitespace-nowrap shrink-0"
            >
              Open PDF
              <ExternalLink className="h-3.5 w-3.5 text-[#2348D6]" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumePdf}
              download="Dhaval_Bodar_Resume.pdf"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2348D6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B39B0] sm:flex-initial whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#DCDFE9] bg-white text-[#141824] transition-colors hover:border-[#2348D6] hover:text-[#2348D6] sm:inline-flex"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile helper banner since many mobile browsers don't scroll PDF iframes inline */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E6E8F0] bg-[#EEF2FF] px-4 py-2.5 text-xs text-[#1E3A8A] sm:hidden">
          <span className="flex items-center gap-2 font-medium">
            <FileText className="h-4 w-4 shrink-0 text-[#2348D6]" aria-hidden="true" />
            Best viewed fullscreen on mobile
          </span>
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#2348D6] underline whitespace-nowrap shrink-0"
          >
            Open Fullscreen
          </a>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-[#F1F3F9]">
          <iframe
            src={PROFILE.resumePdf}
            title="Dhaval Bodar Resume PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
