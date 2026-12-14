'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { CertificationItem } from '@/lib/profile-data';

interface CertificationModalProps {
  certification: CertificationItem | null;
  onClose: () => void;
}

export default function CertificationModal({
  certification,
  onClose,
}: CertificationModalProps) {
  const [focusedProofId, setFocusedProofId] = useState<string | null>(null);

  useEffect(() => {
    if (!certification) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (focusedProofId) {
          setFocusedProofId(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [certification, focusedProofId, onClose]);

  if (!certification) return null;

  const visibleProofs = focusedProofId
    ? certification.proofs.filter((p) => p.id === focusedProofId)
    : certification.proofs;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certification-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E2125]/55 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0.9, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#DCE1E4] bg-[#ECF0F3] text-[#3C3E41] shadow-2xl"
      >
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE1E4] bg-[#ECF0F3]/95 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="neu-surface-sm inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#FF014F]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
            <span>Back to Certifications</span>
          </button>

          <div className="flex items-center gap-2">
            {focusedProofId && (
              <button
                type="button"
                onClick={() => setFocusedProofId(null)}
                className="neu-surface-sm inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#FF014F] transition-colors hover:text-[#D90042]"
              >
                <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Show Both Proofs</span>
              </button>
            )}

            <button
              type="button"
              aria-label="Close certification proofs"
              onClick={onClose}
              className="neu-surface-sm inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#1E2125] transition-colors hover:text-[#FF014F]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Certification Header */}
        <div className="p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DCE1E4] pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#FF014F]">
                <Award className="h-4 w-4" strokeWidth={1.5} />
                <span>Verified Certification &amp; Badge Proofs</span>
              </div>
              <h2
                id="certification-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-[#1E2125] sm:text-3xl"
              >
                {certification.title}
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                {certification.issuer} · {certification.date}
              </p>
            </div>

            {/* Quick Proof View Tabs */}
            <div
              role="group"
              aria-label="Filter certification proof view"
              className="neu-surface-sm inline-flex flex-wrap gap-1 rounded-xl p-1"
            >
              <button
                type="button"
                onClick={() => setFocusedProofId(null)}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  focusedProofId === null
                    ? 'neu-button-rose text-white'
                    : 'text-[#3C3E41] hover:text-[#FF014F]'
                }`}
              >
                Both Proofs (2)
              </button>
              {certification.proofs.map((proof, idx) => (
                <button
                  key={proof.id}
                  type="button"
                  onClick={() => setFocusedProofId(proof.id)}
                  className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                    focusedProofId === proof.id
                      ? 'neu-button-rose text-white'
                      : 'text-[#3C3E41] hover:text-[#FF014F]'
                  }`}
                >
                  {idx === 0 ? 'Certificate' : 'Badge'}
                </button>
              ))}
            </div>
          </div>

          {/* Proofs Grid (Both Proofs Side-by-Side or Single Focused Zoom) */}
          <div
            className={`mt-6 grid grid-cols-1 gap-6 ${
              visibleProofs.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
            }`}
          >
            {visibleProofs.map((proof, idx) => {
              const isFocused = focusedProofId === proof.id;
              return (
                <div
                  key={proof.id}
                  className="neu-surface flex flex-col justify-between rounded-2xl p-4 sm:p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        {idx === 0 && !isFocused ? (
                          <Award className="h-5 w-5 text-[#FF014F]" strokeWidth={1.45} />
                        ) : (
                          <BadgeCheck
                            className="h-5 w-5 text-[#FF014F]"
                            strokeWidth={1.45}
                          />
                        )}
                        <div>
                          <h3 className="text-sm font-bold text-[#1E2125]">
                            {proof.label}
                          </h3>
                          <p className="text-xs text-[#64748B]">{proof.subtitle}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setFocusedProofId(isFocused ? null : proof.id)
                        }
                        aria-label={
                          isFocused
                            ? `Show both proofs for ${certification.title}`
                            : `Enlarge ${proof.label}`
                        }
                        className="neu-surface-sm inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg text-[#3C3E41] transition-colors hover:text-[#FF014F]"
                      >
                        {isFocused ? (
                          <Minimize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                        ) : (
                          <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                        )}
                      </button>
                    </div>

                    {/* Rendered Proof Image */}
                    <button
                      type="button"
                      onClick={() =>
                        setFocusedProofId(isFocused ? null : proof.id)
                      }
                      aria-label={
                        isFocused
                          ? `Collapse ${proof.label} preview`
                          : `Click to enlarge ${proof.label}`
                      }
                      className="neu-inset group relative mt-4 block w-full overflow-hidden rounded-xl bg-white p-1.5 text-left"
                    >
                      <div
                        className={`relative w-full overflow-hidden rounded-lg bg-white ${
                          isFocused ? 'aspect-[4/3]' : 'aspect-[4/3]'
                        }`}
                      >
                        <Image
                          src={proof.previewImagePath}
                          alt={`${certification.title} — ${proof.label}`}
                          fill
                          sizes={
                            isFocused
                              ? '(max-width: 1024px) 100vw, 900px'
                              : '(max-width: 1024px) 100vw, 440px'
                          }
                          referrerPolicy="no-referrer"
                          className="object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                        />
                      </div>
                    </button>
                  </div>

                  {/* Certificate ID & Direct PDF Actions */}
                  <div className="mt-4 space-y-3 border-t border-[#DCE1E4] pt-3.5">
                    {proof.certificateId && (
                      <div className="rounded-lg bg-[#E7ECEF] px-3 py-2 font-mono text-[11px] text-[#3C3E41] break-all">
                        <span className="font-semibold text-[#1E2125]">Cert ID: </span>
                        {proof.certificateId}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={proof.pdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neu-button-rose inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                      >
                        <span>Open Original PDF</span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </a>

                      <a
                        href={proof.pdfPath}
                        download
                        className="neu-surface-sm inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#1E2125] transition-colors hover:text-[#FF014F]"
                      >
                        <Download className="h-3.5 w-3.5 text-[#FF014F]" strokeWidth={1.6} />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
