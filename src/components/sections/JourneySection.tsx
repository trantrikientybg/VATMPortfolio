import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { JourneyData, JourneyStage } from '../../data/portfolioData';
import { cn } from '../../lib/utils';
import { BlurText } from '../ui/BlurText';
import { Magnet } from '../ui/Magnet';
import { ReportModal } from '../ReportModal';

interface JourneySectionProps {
  journey: JourneyData;
  onModalOpenChange?: (isOpen: boolean) => void;
}

export function JourneySection({
  journey,
  onModalOpenChange,
}: JourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalStage, setModalStage] = useState<JourneyStage | null>(null);
  const prefersReduced = useReducedMotion();

  const activeStage = journey.stages[activeIndex] ?? journey.stages[0];

  const openModal = (stage: JourneyStage) => {
    setModalStage(stage);
    onModalOpenChange?.(true);
  };

  const closeModal = () => {
    setModalStage(null);
    onModalOpenChange?.(false);
  };

  const summaryItems = [
    { label: 'Mục tiêu', content: activeStage.summary.goal },
    { label: 'Quá trình thực hiện', content: activeStage.summary.process },
    { label: 'Điều đáng nhớ nhất', content: activeStage.summary.memorable },
    { label: 'Giá trị mình mang theo', content: activeStage.summary.takeaway },
  ];

  return (
    <section
      id="hanh-trinh"
      aria-labelledby="journey-heading"
      className="scroll-mt-20 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section index header */}
        <div className="flex items-baseline justify-between gap-4 border-t border-hairline pt-6">
          <span className="tabular-index text-xs tracking-[0.16em] text-olive">
            03 / HÀNH TRÌNH
          </span>
          <span className="hidden text-xs text-ink-subtle sm:inline">
            06 chặng thực hành
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BlurText
              as="h2"
              id="journey-heading"
              text={journey.sectionTitle}
              className="font-display text-3xl font-light tracking-[-0.025em] text-ink sm:text-5xl"
            />
          </div>
          <p className="font-display text-base font-light italic leading-relaxed text-ink-muted lg:col-span-7 lg:text-lg">
            &ldquo;{journey.leadQuote}&rdquo;
          </p>
        </div>

        {/* Asymmetric 12-column editorial index + dossier reader */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 4 columns: Hairline Editorial Index */}
          <div
            role="tablist"
            aria-label="Sáu chặng học tập"
            className="divide-y divide-hairline border-y border-hairline lg:col-span-4"
          >
            {journey.stages.map((stage, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${stage.id}`}
                  id={`tab-${stage.id}`}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    'group flex w-full items-center justify-between gap-4 px-4 py-4.5 text-left transition-colors duration-200',
                    isActive
                      ? 'bg-charcoal text-paper'
                      : 'bg-transparent text-ink hover:bg-stone'
                  )}
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={cn(
                        'tabular-index text-xs tracking-[0.12em]',
                        isActive ? 'text-citron' : 'text-ink-subtle'
                      )}
                    >
                      {stage.number}
                    </span>
                    <span className="text-[15px] font-normal">
                      {stage.shortTitle}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-1.5 w-1.5 shrink-0 rounded-full transition-opacity duration-200',
                      isActive
                        ? 'bg-citron opacity-100'
                        : 'bg-olive opacity-0 group-hover:opacity-60'
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 8 columns: Clean architectural dossier sheet */}
          <div className="lg:col-span-8">
            <motion.article
              key={activeStage.id}
              role="tabpanel"
              id={`panel-${activeStage.id}`}
              aria-labelledby={`tab-${activeStage.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2px] border border-hairline bg-surface p-7 sm:p-10"
            >
              {/* Dossier meta row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
                <span className="tabular-index text-xs font-medium tracking-[0.14em] text-olive uppercase">
                  Chặng {activeStage.number}
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-subtle">
                  {activeStage.tools.map((tool, i) => (
                    <span key={tool} className="inline-flex items-center gap-3">
                      {i > 0 && (
                        <span aria-hidden="true" className="text-hairline-strong">
                          /
                        </span>
                      )}
                      <span>{tool}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Stage title & real assignment title */}
              <h3 className="mt-6 font-display text-2xl font-normal tracking-[-0.02em] text-ink sm:text-3xl">
                {activeStage.shortTitle}
              </h3>
              <p className="mt-2 text-sm font-medium text-olive sm:text-[15px]">
                {activeStage.assignmentTitle}
              </p>

              {/* 4 structured subsections separated by quiet hairlines */}
              <div className="mt-8 divide-y divide-hairline border-t border-hairline">
                {summaryItems.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                  >
                    <h4 className="text-[11px] font-medium tracking-[0.12em] text-olive uppercase sm:col-span-4 sm:pt-1">
                      {item.label}
                    </h4>
                    <p className="text-sm leading-[1.8] text-ink-muted sm:col-span-8 sm:text-[15px]">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* Editorial CTA wrapped in subtle Magnet */}
              <div className="mt-8 border-t border-hairline pt-7">
                <Magnet padding={40} magnetStrength={4.5} maxOffset={5}>
                  <button
                    type="button"
                    onClick={() => openModal(activeStage)}
                    className="group inline-flex items-center gap-2.5 rounded-sm bg-charcoal px-6 py-3 text-sm font-normal tracking-[0.02em] text-paper transition-colors duration-200 hover:bg-olive"
                  >
                    <span>Xem chi tiết báo cáo</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </button>
                </Magnet>
              </div>
            </motion.article>
          </div>
        </div>
      </div>

      {/* Magazine Reading Sheet Modal */}
      <ReportModal stage={modalStage} onClose={closeModal} />
    </section>
  );
}
