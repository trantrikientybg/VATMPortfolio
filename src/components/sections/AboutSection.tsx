import type { AboutData, ValueItem } from '../../data/portfolioData';
import {
  LemonSliceIcon,
  MintLeafIcon,
  SunRayIcon,
  WaterDropIcon,
} from '../BotanicalIcons';

interface AboutSectionProps {
  about: AboutData;
}

function renderValueIcon(iconKey: ValueItem['iconKey']) {
  const iconClass = 'h-5 w-5 text-citrus';
  switch (iconKey) {
    case 'sprout':
      return <LemonSliceIcon className={iconClass} />;
    case 'sparkles-light':
      return <SunRayIcon className={iconClass} />;
    case 'scale':
      return <WaterDropIcon className={iconClass} />;
    case 'leaf':
      return <MintLeafIcon className={iconClass} />;
  }
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="minh-la-ai"
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 flex items-center gap-4">
          <h2
            id="about-heading"
            className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {about.sectionTitle}
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-lemon via-mint/70 to-transparent" />
        </div>

        {/* 12-column editorial grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Left card: "Xin chào!" */}
          <article className="relative overflow-hidden rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-9 lg:col-span-5">
            <MintLeafIcon className="pointer-events-none absolute -right-4 -bottom-4 h-24 w-24 text-mint/35" />
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cream text-citrus ring-1 ring-lemon">
                <LemonSliceIcon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-2xl font-semibold text-ink">
                {about.greetingTitle}
              </h3>
            </div>

            <div className="mt-6 space-y-4 max-w-prose text-[15px] leading-relaxed text-ink-muted sm:text-base">
              {about.introParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>

          {/* Right column: stacked "Mình tin vào…" and "Mình đang hướng tới…" */}
          <div className="flex flex-col gap-6 lg:col-span-7 lg:gap-7">
            {/* Top-right card: "Mình tin vào…" (2x2 grid) */}
            <article className="rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-ink">
                {about.valuesTitle}
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {about.values.map((value) => (
                  <div
                    key={value.id}
                    className="group rounded-2xl border border-lemon/65 bg-cream-light/90 p-4.5 transition-colors duration-200 hover:border-mint hover:bg-cream/80"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-lemon/80 transition-transform duration-200 group-hover:scale-105">
                        {renderValueIcon(value.iconKey)}
                      </span>
                      <h4 className="font-display text-base font-semibold text-ink">
                        {value.title}
                      </h4>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* Bottom-right card: "Mình đang hướng tới…" */}
            <article className="rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-ink">
                {about.goalsTitle}
              </h3>

              <ul className="mt-5 space-y-3">
                {about.goals.map((goal, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-muted"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center text-citrus">
                      {index % 2 === 0 ? (
                        <LemonSliceIcon className="h-4.5 w-4.5" />
                      ) : (
                        <MintLeafIcon className="h-4.5 w-4.5" />
                      )}
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* Full-width bottom card: "Sứ mệnh của Portfolio" */}
          <article className="rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-9 lg:col-span-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-display text-2xl font-semibold text-ink">
                {about.missionTitle}
              </h3>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-mint/80 bg-cream px-3.5 py-1 text-xs font-medium text-citrus">
                <MintLeafIcon className="h-3.5 w-3.5" />
                Digital Learning Space
              </span>
            </div>

            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
              {about.missionIntro}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {about.missionPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3.5 rounded-2xl border border-mint/55 bg-cream-light px-5 py-4"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lemon font-display text-xs font-semibold text-ink">
                    0{index + 1}
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-ink sm:text-[15px]">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
