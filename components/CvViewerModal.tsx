'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE_DATA } from '@/lib/profile-data';

interface CvViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CV_PAGES = [
  {
    page: 1,
    src: '/assets/cv/cv-v2-page-1.png',
    alt: 'Marc Gabriel Nizeyimana CV — Page 1 of 2',
  },
  {
    page: 2,
    src: '/assets/cv/cv-v2-page-2.png',
    alt: 'Marc Gabriel Nizeyimana CV — Page 2 of 2',
  },
];

export default function CvViewerModal({ isOpen, onClose }: CvViewerModalProps) {
  const [selectedPage, setSelectedPage] = useState<'all' | 1 | 2>('all');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const visiblePages =
    selectedPage === 'all'
      ? CV_PAGES
      : CV_PAGES.filter((p) => p.page === selectedPage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-viewer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2125]/55 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0.9, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#DCE1E4] bg-[#ECF0F3] text-[#3C3E41] shadow-2xl"
      >
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE1E4] bg-[#ECF0F3]/95 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="neu-surface-sm inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#FF014F]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
            <span>Back to Profile</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE_DATA.cvPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-surface-sm inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#FF014F]"
            >
              <span>Open PDF</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
            </a>

            <a
              href={PROFILE_DATA.cvPdfPath}
              download="Marc_Gabriel_Nizeyimana_CV.pdf"
              className="neu-button-rose inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              aria-label="Close CV document viewer"
              onClick={onClose}
              className="neu-surface-sm inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-[#1E2125] transition-colors hover:text-[#FF014F]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Document Header & Page Controls */}
        <div className="p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DCE1E4] pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#FF014F]">
                <FileText className="h-4 w-4" strokeWidth={1.5} />
                <span>Curriculum Vitae Document</span>
              </div>
              <h2
                id="cv-viewer-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-[#1E2125] sm:text-3xl"
              >
                {PROFILE_DATA.fullName} — CV
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Data Analyst · Web Developer · IT Support · 2 Pages (PDF Preview)
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter CV pages"
              className="neu-surface-sm inline-flex flex-wrap gap-1 rounded-xl p-1"
            >
              <button
                type="button"
                onClick={() => setSelectedPage('all')}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  selectedPage === 'all'
                    ? 'neu-button-rose text-white'
                    : 'text-[#3C3E41] hover:text-[#FF014F]'
                }`}
              >
                All Pages (2)
              </button>
              <button
                type="button"
                onClick={() => setSelectedPage(1)}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  selectedPage === 1
                    ? 'neu-button-rose text-white'
                    : 'text-[#3C3E41] hover:text-[#FF014F]'
                }`}
              >
                Page 1
              </button>
              <button
                type="button"
                onClick={() => setSelectedPage(2)}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  selectedPage === 2
                    ? 'neu-button-rose text-white'
                    : 'text-[#3C3E41] hover:text-[#FF014F]'
                }`}
              >
                Page 2
              </button>
            </div>
          </div>

          {/* Rendered CV Document Pages */}
          <div className="mt-6 space-y-6">
            {visiblePages.map((p) => (
              <div key={p.page} className="neu-surface rounded-2xl p-3 sm:p-5">
                <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-[#64748B]">
                  <span>Page {p.page} of 2</span>
                  <span className="font-mono">Marc_Gabriel_Nizeyimana_CV.pdf</span>
                </div>
                <div className="neu-inset overflow-hidden rounded-xl bg-white p-1.5 sm:p-2">
                  <div className="relative aspect-[850/1100] w-full overflow-hidden rounded-lg bg-white">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 820px"
                      referrerPolicy="no-referrer"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
