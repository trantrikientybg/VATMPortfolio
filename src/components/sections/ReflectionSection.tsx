import {
  BookOpen,
  Compass,
  Handshake,
  MessageCircle,
  MessageSquareText,
  NotebookPen,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  SpellCheck2,
} from 'lucide-react';
import type { DigitalSkill, ReflectionData } from '../../data/portfolioData';
import {
  IceCubeIcon,
  LemonSliceIcon,
  MintLeafIcon,
  WaterDropIcon,
} from '../BotanicalIcons';

interface ReflectionSectionProps {
  reflection: ReflectionData;
}

function renderSkillIcon(iconKey: DigitalSkill['iconKey']) {
  const props = { className: 'h-5 w-5 text-citrus', strokeWidth: 1.5 };
  switch (iconKey) {
    case 'search':
      return <Search {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'message':
      return <MessageCircle {...props} />;
    case 'users':
      return <Handshake {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'book':
      return <BookOpen {...props} />;
  }
}

function renderAiToolBadgeIcon(name: string) {
  const props = { className: 'h-4 w-4 text-citrus', strokeWidth: 1.5 };
  switch (name) {
    case 'ChatGPT':
      return <MessageSquareText {...props} />;
    case 'Canva AI':
      return <Palette {...props} />;
    case 'Notion AI':
      return <NotebookPen {...props} />;
    case 'Grammarly':
      return <SpellCheck2 {...props} />;
    case 'Gemini':
    default:
      return <Sparkles {...props} />;
  }
}

export function ReflectionSection({ reflection }: ReflectionSectionProps) {
  return (
    <section
      id="nhin-lai"
      aria-labelledby="reflection-heading"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:space-y-12 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4">
          <h2
            id="reflection-heading"
            className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {reflection.sectionTitle}
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-lemon via-mint/70 to-transparent" />
        </div>

        {/* Block 1: Two side-by-side comparison cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {/* First day */}
          <article className="relative overflow-hidden rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-9">
            <LemonSliceIcon className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 text-lemon/45" />
            <WaterDropIcon className="pointer-events-none absolute right-6 bottom-6 h-5 w-5 text-mint" />

            <span className="inline-block rounded-full bg-cream px-3.5 py-1 text-xs font-semibold text-bark ring-1 ring-lemon/75">
              {reflection.firstDay.subtitle}
            </span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
              {reflection.firstDay.title}
            </h3>
            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-ink-muted">
              {reflection.firstDay.description}
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-dashed border-lemon pt-4">
              {reflection.firstDay.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                >
                  <WaterDropIcon className="mt-1 h-4 w-4 shrink-0 text-bark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Present day */}
          <article className="relative overflow-hidden rounded-3xl border border-mint/85 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(120,155,85,0.14)] sm:p-9">
            <LemonSliceIcon className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 text-mint/45" />
            <WaterDropIcon className="pointer-events-none absolute right-6 bottom-6 h-5 w-5 text-citrus/70" />

            <span className="inline-block rounded-full bg-lemon px-3.5 py-1 text-xs font-semibold text-ink">
              {reflection.presentDay.subtitle}
            </span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
              {reflection.presentDay.title}
            </h3>
            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-ink-muted">
              {reflection.presentDay.description}
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-dashed border-mint pt-4">
              {reflection.presentDay.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                >
                  <LemonSliceIcon className="mt-1 h-4 w-4 shrink-0 text-citrus" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Block 2: "Dấu ấn học tập" — 6 digital skills in 3-column grid */}
        <div className="rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold text-ink">
              {reflection.skillsTitle}
            </h3>
            <span className="rounded-full bg-cream px-3.5 py-1 text-xs font-medium text-citrus ring-1 ring-mint/70">
              6 năng lực số cốt lõi
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reflection.digitalSkills.map((skill) => (
              <div
                key={skill.id}
                className="group rounded-2xl border border-lemon/75 bg-cream-light/85 p-5 transition-colors duration-200 hover:border-mint hover:bg-cream/85"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white ring-1 ring-lemon transition-transform duration-200 group-hover:scale-105">
                  {renderSkillIcon(skill.iconKey)}
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold leading-snug text-ink">
                  {skill.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Block 3: Table "Những người bạn AI đồng hành" */}
        <div className="rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-semibold text-ink">
              {reflection.aiTableTitle}
            </h3>
            <span className="text-xs text-ink-muted sm:hidden">
              Vuốt ngang để xem đầy đủ
            </span>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-lemon/80">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="bg-lemon text-ink">
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-sm font-semibold text-[#2E461D]"
                  >
                    Công cụ AI
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-sm font-semibold text-[#2E461D]"
                  >
                    Vai trò
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-sm font-semibold text-[#2E461D]"
                  >
                    Ứng dụng nổi bật
                  </th>
                </tr>
              </thead>
              <tbody>
                {reflection.aiCompanions.map((tool) => (
                  <tr
                    key={tool.name}
                    className="border-t border-dashed border-[#E6D568] align-top transition-colors hover:bg-cream/55"
                  >
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cream ring-1 ring-lemon/85">
                          {renderAiToolBadgeIcon(tool.name)}
                        </span>
                        <span className="font-display text-base font-semibold text-ink">
                          {tool.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-citrus">
                      {tool.role}
                    </td>
                    <td className="px-5 py-4 text-sm leading-relaxed text-ink-muted">
                      {tool.highlight}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Block 4: "Quá trình hoàn thiện Portfolio" (2 side-by-side cards) */}
        <div>
          <h3 className="mb-5 font-display text-2xl font-semibold text-ink">
            {reflection.processTitle}
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            <article className="rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lemon/75 text-ink">
                  <LemonSliceIcon className="h-5 w-5" />
                </span>
                <h4 className="font-display text-xl font-semibold text-ink">
                  {reflection.mostValued.title}
                </h4>
              </div>
              <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-ink-muted">
                {reflection.mostValued.content}
              </p>
            </article>

            <article className="rounded-3xl border border-lemon/80 bg-white p-7 shadow-[0_12px_32px_-14px_rgba(36,51,27,0.08)] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint/45 text-ink">
                  <MintLeafIcon className="h-5 w-5 text-citrus" />
                </span>
                <h4 className="font-display text-xl font-semibold text-ink">
                  {reflection.challenges.title}
                </h4>
              </div>
              <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-ink-muted">
                {reflection.challenges.content}
              </p>
            </article>
          </div>
        </div>

        {/* Block 5: Closing Quote Box ("Lời kết") */}
        <article className="relative overflow-hidden rounded-3xl border border-lemon bg-[#FBF4B8]/85 px-7 py-10 text-center shadow-[0_14px_36px_-16px_rgba(36,51,27,0.08)] sm:px-14 sm:py-12">
          {/* Corner botanical line-art decorations */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 text-citrus/50 sm:top-6 sm:left-6"
          >
            <LemonSliceIcon className="h-8 w-8 sm:h-10 sm:w-10" />
            <IceCubeIcon className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 text-citrus/50 sm:right-6 sm:bottom-6"
          >
            <IceCubeIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            <MintLeafIcon className="h-8 w-8 sm:h-10 sm:w-10" />
          </div>

          <span className="inline-block rounded-full bg-white/80 px-4 py-1 text-xs font-semibold tracking-wider text-citrus">
            {reflection.closingTitle}
          </span>
          <blockquote className="mx-auto mt-4 max-w-3xl font-display text-lg italic leading-relaxed text-ink sm:text-xl">
            &ldquo;{reflection.closingText}&rdquo;
          </blockquote>
        </article>
      </div>
    </section>
  );
}
