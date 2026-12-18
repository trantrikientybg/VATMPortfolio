import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';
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
          className="inline-flex items-center gap-1 break-all font-normal text-olive underline decoration-olive/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
        >
          <span>{part}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={1.25} />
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
            className="mt-8 border-b border-hairline pb-2.5 font-display text-lg font-normal text-ink first:mt-0 sm:text-xl"
          >
            {block.text}
          </h4>
        );
      }
      return (
        <h5
          key={index}
          className="mt-6 text-xs font-medium tracking-[0.12em] text-olive uppercase"
        >
          {block.text}
        </h5>
      );

    case 'paragraph':
      return (
        <p
          key={index}
          className="mt-3.5 text-sm leading-[1.8] text-ink-muted sm:text-[15px]"
        >
          {renderTextWithLinks(block.text)}
        </p>
      );

    case 'bullets':
      return (
        <ul key={index} className="mt-4 space-y-2.5">
          {block.items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="flex items-start gap-3 text-sm leading-[1.75] text-ink-muted sm:text-[15px]"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-olive"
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
          className="mt-5 border-l border-olive bg-mint-cream px-5 py-4"
        >
          {block.label && (
            <figcaption className="mb-1.5 text-[11px] font-medium tracking-[0.12em] text-olive uppercase">
              {block.label}
            </figcaption>
          )}
          <blockquote className="font-display text-sm font-light italic leading-relaxed text-ink sm:text-[15px]">
            &ldquo;{block.text}&rdquo;
          </blockquote>
        </figure>
      );

    case 'table':
      return (
        <div
          key={index}
          className="mt-5 overflow-x-auto border-y border-hairline bg-surface"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-ink/25 text-[11px] tracking-[0.08em] text-ink-muted uppercase">
                {block.headers.map((header, headerIndex) => (
                  <th
                    key={headerIndex}
                    scope="col"
                    className="px-3.5 py-3 font-medium whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-dashed divide-hairline">
              {block.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="align-top transition-colors hover:bg-sunlight/80"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-3.5 py-3 leading-relaxed text-ink-muted"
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
          className="fixed inset-0 z-[60] flex items-center justify-center bg-orchard/45 p-4 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-md border border-hairline-strong bg-sheet shadow-2xl"
          >
            {/* Reading Sheet Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline bg-sunlight px-6 py-5 sm:px-9 sm:py-6">
              <div>
                <span className="tabular-index text-[11px] font-medium tracking-[0.16em] text-olive uppercase">
                  Chặng {stage.number} · {stage.shortTitle}
                </span>
                <h3
                  id="report-modal-title"
                  className="mt-2 font-display text-xl font-normal leading-snug text-ink sm:text-2xl"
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
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-hairline text-ink transition-colors hover:bg-stone"
              >
                <X className="h-4.5 w-4.5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Reading Sheet Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-6 py-7 sm:px-9 sm:py-8"
            >
              <div className="mx-auto max-w-2xl">
                {stage.reportBlocks.map((block, index) =>
                  renderReportBlock(block, index)
                )}
              </div>
            </div>

            {/* Reading Sheet Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-sunlight px-6 py-4 sm:px-9">
              <span className="text-xs text-ink-subtle">
                Tài liệu gốc: {stage.sourceFile}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm bg-orchard px-5 py-2 text-xs font-medium tracking-[0.06em] text-sunlight uppercase transition-colors hover:bg-orchard-mid"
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
