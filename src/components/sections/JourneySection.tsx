import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FileText } from 'lucide-react';
import type { JourneyData, JourneyStage } from '../../data/portfolioData';
import { cn } from '../../lib/utils';
import {
  LemonSliceIcon,
  MintLeafIcon,
  WaterDropIcon,
} from '../BotanicalIcons';
import { ReportModal } from '../ReportModal';

interface JourneySectionProps {
  journey: JourneyData;
  onModalOpenChange?: (isOpen: boolean) => void;
}

function renderStageAccentIcon(index: number, isActive: boolean) {
  const iconClass = cn(
    'h-4 w-4 shrink-0 transition-colors',
    isActive ? 'text-lemon' : 'text-citrus'
  );
  const mod = index % 3;
  if (mod === 0) return <LemonSliceIcon className={iconClass} />;
  if (mod === 1) return <WaterDropIcon className={iconClass} />;
  return <MintLeafIcon className={iconClass} />;
}

export function JourneySection({
  journey,
  onModalOpenChange,
}: JourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalStage, setModalStage] = useState<JourneyStage | null>(null);
  const prefersReduced = useReducedMotion();

  const openModal = (stage: JourneyStage) => {
    setModalStage(stage);
    onModalOpenChange?.(true);
  };

  const closeModal = () => {
    setModalStage(null);
    onModalOpenChange?.(false);
  };

  const activeStage = journey.stages[activeIndex] ?? journey.stages[0];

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
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header & lead quote */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-4">
            <h2
              id="journey-heading"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              {journey.sectionTitle}
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-lemon via-mint/70 to-transparent" />
          </div>
          <p className="mt-4 font-display text-base italic leading-relaxed text-ink-muted sm:text-lg">
            &ldquo;{journey.leadQuote}&rdquo;
          </p>
        </div>

        {/* 2-column interactive stage selector + detail panel */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left column: 6 vertical stage selector buttons */}
          <div
            role="tablist"
            aria-label="Sáu chặng học tập"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1"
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
                    'group flex w-full items-center gap-3.5 rounded-2xl border px-4.5 py-3.5 text-left transition-all duration-200',
                    isActive
                      ? 'border-citrus bg-citrus text-white shadow-[0_10px_24px_-12px_rgba(120,155,85,0.65)]'
                      : 'border-lemon bg-white text-ink hover:border-mint hover:bg-[#FCF4B6]/65'
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-semibold transition-colors',
                      isActive
                        ? 'bg-white/18 text-white'
                        : 'bg-cream text-citrus group-hover:bg-white'
                    )}
                  >
                    {stage.number}
                  </span>

                  {renderStageAccentIcon(index, isActive)}

                  <span className="font-medium text-sm sm:text-[15px]">
                    {stage.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right column: Dynamic stage content card */}
          <div className="lg:col-span-8">
            <motion.article
              key={activeStage.id}
              role="tabpanel"
              id={`panel-${activeStage.id}`}
              aria-labelledby={`tab-${activeStage.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_14px_36px_-16px_rgba(36,51,27,0.09)] sm:p-9"
            >
                {/* Stage header */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lemon px-3.5 py-1 text-xs font-semibold text-ink">
                    Chặng {activeStage.number}
                  </span>
                  {activeStage.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-mint/80 bg-cream-light px-3 py-1 text-xs font-medium text-ink-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-[1.7rem]">
                  {activeStage.shortTitle}
                </h3>
                <p className="mt-1 text-sm font-medium text-citrus sm:text-base">
                  {activeStage.assignmentTitle}
                </p>

                {/* 4 detailed sections with left pastel-lemon vertical line */}
                <div className="mt-7 space-y-5">
                  {summaryItems.map((item) => (
                    <div
                      key={item.label}
                      className="border-l-[3px] border-lemon pl-4 sm:pl-5"
                    >
                      <h4 className="font-display text-base font-semibold text-ink">
                        {item.label}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                        {item.content}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Action button to open detailed report modal */}
                <div className="mt-8 border-t border-dashed border-lemon pt-6">
                  <button
                    type="button"
                    onClick={() => openModal(activeStage)}
                    className="inline-flex items-center gap-2.5 rounded-full bg-citrus px-6 py-3 text-sm font-medium text-white shadow-xs transition-all duration-200 hover:bg-citrus-dark hover:shadow-md"
                  >
                    <FileText className="h-4 w-4" strokeWidth={1.5} />
                    <span>Xem chi tiết báo cáo</span>
                  </button>
                </div>
              </motion.article>
          </div>
        </div>
      </div>

      {/* Report Detail Modal */}
      <ReportModal stage={modalStage} onClose={closeModal} />
    </section>
  );
}
