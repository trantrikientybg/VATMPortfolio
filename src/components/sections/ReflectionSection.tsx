import {
  BookOpen,
  Compass,
  Handshake,
  MessageCircle,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { DigitalSkill, ReflectionData } from '../../data/portfolioData';
import { BlurText } from '../ui/BlurText';
import { Highlighter } from '../ui/Highlighter';
import { MagicCard } from '../ui/MagicCard';

interface ReflectionSectionProps {
  reflection: ReflectionData;
}

function renderSkillIcon(iconKey: DigitalSkill['iconKey']) {
  const props = { size: 18, strokeWidth: 1.25, className: 'text-olive shrink-0' };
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

export function ReflectionSection({ reflection }: ReflectionSectionProps) {
  return (
    <section
      id="nhin-lai"
      aria-labelledby="reflection-heading"
      className="scroll-mt-20 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-24 px-6 lg:px-8">
        {/* Section index header */}
        <div>
          <div className="flex items-baseline justify-between gap-4 border-t border-hairline pt-6">
            <span className="tabular-index text-xs tracking-[0.16em] text-olive">
              04 / NHÌN LẠI
            </span>
            <span className="hidden text-xs text-ink-subtle sm:inline">
              Chuyển biến &amp; Đúc kết
            </span>
          </div>

          <BlurText
            as="h2"
            id="reflection-heading"
            text={reflection.sectionTitle}
            className="mt-6 font-display text-3xl font-light tracking-[-0.025em] text-ink sm:text-5xl"
          />

          {/* Block 1: Before vs Now — 2 columns separated by a single 1px hairline */}
          <div className="mt-14 grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
            {/* Before */}
            <article className="py-9 md:pr-10 lg:pr-12">
              <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-ink-subtle uppercase">
                <span>BEFORE</span>
                <span>{reflection.firstDay.subtitle}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-normal text-ink">
                {reflection.firstDay.title}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-ink-muted">
                {reflection.firstDay.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                {reflection.firstDay.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-ink-muted"
                  >
                    <span className="tabular-index text-[11px] text-ink-subtle">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Now — subtly tinted #EFECE2/80 */}
            <article className="bg-stone/75 px-6 py-9 sm:px-8 md:pl-10 lg:pl-12">
              <div className="flex items-center justify-between text-[11px] tracking-[0.16em] text-olive uppercase">
                <span className="font-medium">NOW</span>
                <span>{reflection.presentDay.subtitle}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-normal text-ink">
                {reflection.presentDay.title}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-ink-muted">
                {reflection.presentDay.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-hairline pt-5">
                {reflection.presentDay.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-ink"
                  >
                    <span className="tabular-index text-[11px] text-olive">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        {/* Block 2: "Dấu ấn học tập" — 3x2 Hairline Grid with whisper-soft MagicCard */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">
              {reflection.skillsTitle}
            </h3>
            <span className="tabular-index text-xs tracking-[0.12em] text-ink-subtle uppercase">
              06 năng lực số
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 border-t border-l border-hairline md:grid-cols-2 lg:grid-cols-3">
            {reflection.digitalSkills.map((skill, index) => (
              <MagicCard
                key={skill.id}
                className="border-r border-b border-hairline bg-paper p-7 transition-colors duration-200 hover:bg-surface/65"
                gradientColor="rgba(233, 216, 82, 0.13)"
                gradientSize={240}
              >
                <div className="flex items-center justify-between">
                  {renderSkillIcon(skill.iconKey)}
                  <span className="tabular-index text-[11px] tracking-[0.14em] text-ink-subtle">
                    0{index + 1}
                  </span>
                </div>
                <h4 className="mt-5 font-display text-lg font-normal leading-snug text-ink">
                  {skill.title}
                </h4>
                <p className="mt-2.5 text-sm leading-[1.75] text-ink-muted">
                  {skill.description}
                </p>
              </MagicCard>
            ))}
          </div>
        </div>

        {/* Block 3: Swiss Minimal Table — "Những người bạn AI đồng hành" */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">
              {reflection.aiTableTitle}
            </h3>
            <span className="text-xs text-ink-subtle sm:hidden">
              Vuốt ngang để xem đầy đủ
            </span>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/30 text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                  <th scope="col" className="py-3.5 pr-6">
                    Công cụ AI
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Vai trò
                  </th>
                  <th scope="col" className="py-3.5 pl-6">
                    Ứng dụng nổi bật
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashed divide-hairline-strong">
                {reflection.aiCompanions.map((tool, index) => (
                  <tr
                    key={tool.name}
                    className="align-top transition-colors duration-200 hover:bg-stone/55"
                  >
                    <td className="py-5 pr-6 whitespace-nowrap">
                      <span className="inline-flex items-baseline gap-3">
                        <span className="tabular-index text-[11px] text-ink-subtle">
                          0{index + 1}
                        </span>
                        <span className="font-display text-base font-normal text-ink">
                          {tool.name}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-olive">
                      {tool.role}
                    </td>
                    <td className="py-5 pl-6 text-sm leading-[1.75] text-ink-muted">
                      {tool.highlight}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Block 4: "Quá trình hoàn thiện Portfolio" — 2 minimalist columns */}
        <div>
          <h3 className="font-display text-2xl font-normal text-ink sm:text-3xl">
            {reflection.processTitle}
          </h3>
          <div className="mt-8 grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
            <article className="py-8 md:pr-10 lg:pr-12">
              <span className="tabular-index text-[11px] tracking-[0.14em] text-olive uppercase">
                01 · Tâm đắc
              </span>
              <h4 className="mt-3 font-display text-xl font-normal text-ink">
                {reflection.mostValued.title}
              </h4>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-ink-muted">
                {reflection.mostValued.content}
              </p>
            </article>

            <article className="py-8 md:pl-10 lg:pl-12">
              <span className="tabular-index text-[11px] tracking-[0.14em] text-olive uppercase">
                02 · Thử thách
              </span>
              <h4 className="mt-3 font-display text-xl font-normal text-ink">
                {reflection.challenges.title}
              </h4>
              <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.8] text-ink-muted">
                {reflection.challenges.content}
              </p>
            </article>
          </div>
        </div>

        {/* Block 5: Editorial Pull-Quote ("Lời kết") */}
        <article className="py-10 text-center sm:py-16">
          <span className="text-[11px] font-medium tracking-[0.2em] text-olive uppercase">
            {reflection.closingTitle}
          </span>
          <blockquote className="mx-auto mt-6 max-w-3xl font-display text-2xl font-light italic leading-[1.55] text-ink sm:text-3xl">
            &ldquo;Just like a fresh summer breeze, every new experience brings
            new energy. Mỗi bài học, mỗi thử thách đều là một cơ hội để mình làm
            mới bản thân và tiến gần hơn đến{' '}
            <Highlighter color="rgba(233, 216, 82, 0.45)" delay={0.2}>
              phiên bản tốt nhất
            </Highlighter>{' '}
            của chính mình.&rdquo;
          </blockquote>
        </article>
      </div>
    </section>
  );
}
