import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, FileText, X } from 'lucide-react';
import type { JourneyStage, ReportBlock } from '../data/portfolioData';

interface ReportModalProps {
  stage: JourneyStage | null;
  onClose: () => void;
}

const URL_REGEX = /(https?:\/\/[^\s]+)/g;

function renderTextWithLinks(text: string) {
  const parts = text.split(URL_REGEX);
  return parts.map((part, index) => {
    if (part.startsWith('http://') || part.startsWith('https://')) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 break-all font-medium text-citrus underline decoration-mint underline-offset-4 transition-colors hover:text-ink"
        >
          <span>{part}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
        </a>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

function renderReportBlock(block: ReportBlock, index: number) {
  switch (block.type) {
    case 'heading':
      if (block.level === 2) {
        return (
          <h4
            key={index}
            className="mt-6 border-b border-dashed border-lemon pb-2 font-display text-lg font-semibold text-ink first:mt-0 sm:text-xl"
          >
            {block.text}
          </h4>
        );
      }
      return (
        <h5
          key={index}
          className="mt-5 font-display text-base font-semibold text-citrus sm:text-lg"
        >
          {block.text}
        </h5>
      );

    case 'paragraph':
      return (
        <p
          key={index}
          className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]"
        >
          {renderTextWithLinks(block.text)}
        </p>
      );

    case 'bullets':
      return (
        <ul key={index} className="mt-3 space-y-2.5 pl-1">
          {block.items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-citrus"
              />
              <span>{renderTextWithLinks(item)}</span>
            </li>
          ))}
        </ul>
      );

    case 'quote':
      return (
        <figure
          key={index}
          className="mt-4 rounded-2xl border border-lemon/80 bg-cream/75 p-4 sm:p-5"
        >
          {block.label && (
            <figcaption className="mb-1.5 text-xs font-semibold tracking-wide text-citrus">
              {block.label}
            </figcaption>
          )}
          <blockquote className="font-display text-sm italic leading-relaxed text-ink sm:text-[15px]">
            &ldquo;{block.text}&rdquo;
          </blockquote>
        </figure>
      );

    case 'table':
      return (
        <div
          key={index}
          className="mt-4 overflow-x-auto rounded-2xl border border-lemon/80 bg-white"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-lemon/80 text-ink">
                {block.headers.map((header, headerIndex) => (
                  <th
                    key={headerIndex}
                    scope="col"
                    className="px-3.5 py-2.5 font-semibold whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-t border-dashed border-lemon/75 align-top transition-colors hover:bg-cream-light"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-3.5 py-2.5 leading-relaxed text-ink-muted"
                    >
                      {renderTextWithLinks(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function ReportModal({ stage, onClose }: ReportModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!stage) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [stage, onClose]);

  return (
    <AnimatePresence>
      {stage && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/35 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-lemon bg-white shadow-2xl"
          >
            {/* Modal header */}
            <div className="flex items-start justify-between gap-4 border-b border-lemon/75 bg-cream/65 px-6 py-5 sm:px-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-lemon px-3 py-1 text-xs font-semibold text-ink">
                  <FileText className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>
                    Chặng {stage.number} — {stage.shortTitle}
                  </span>
                </div>
                <h3
                  id="report-modal-title"
                  className="mt-2.5 font-display text-xl font-semibold text-ink sm:text-2xl"
                >
                  {stage.reportTitle}
                </h3>
                {stage.reportSubtitle && (
                  <p className="mt-1 text-sm text-ink-muted">
                    {stage.reportSubtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng hộp thoại báo cáo"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lemon/80 bg-white text-ink transition-colors hover:bg-lemon/60"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable report content */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7"
            >
              {stage.reportBlocks.map((block, index) =>
                renderReportBlock(block, index)
              )}
            </div>

            {/* Modal footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-lemon/75 bg-cream-light px-6 py-4 sm:px-8">
              <span className="text-xs text-ink-muted">
                Tài liệu gốc: {stage.sourceFile}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-citrus px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-citrus-dark"
              >
                Đóng
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
