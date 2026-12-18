import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import type { NavItem, SectionId } from '../data/portfolioData';
import { cn } from '../lib/utils';
import { LemonSliceIcon } from './BotanicalIcons';
import { ScrollProgress } from './ui/ScrollProgress';

interface NavbarProps {
  brandName: string;
  items: NavItem[];
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

export function Navbar({
  brandName,
  items,
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: SectionId
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-sunlight/82 backdrop-blur-md">
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8"
      >
        {/* Minimal Editorial Wordmark */}
        <a
          href="#mo-dau"
          onClick={(e) => handleLinkClick(e, 'mo-dau')}
          className="group inline-flex items-center gap-2 py-1 text-ink transition-colors hover:text-orchard-mid"
        >
          <LemonSliceIcon className="h-4 w-4 text-olive transition-transform duration-300 group-hover:rotate-45" />
          <span className="font-display text-xl font-normal tracking-[-0.02em]">
            {brandName}
          </span>
        </a>

        {/* Desktop navigation — quiet typographic links with sliding 1.5px orchard underline */}
        <ul className="hidden items-center gap-7 md:flex">
          {items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex py-1.5 text-[13px] tracking-[0.04em] transition-colors duration-200',
                    isActive
                      ? 'font-medium text-ink'
                      : 'font-normal text-ink-muted hover:text-ink'
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-olive"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-hairline text-ink transition-colors hover:bg-stone md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4.5 w-4.5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4.5 w-4.5" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {/* Ultra-thin 1.5px scroll progress bar flush at bottom of navbar */}
      <ScrollProgress className="absolute inset-x-0 bottom-0" />

      {/* Mobile dropdown drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-sunlight/96 backdrop-blur-md md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col divide-y divide-hairline px-6 py-2">
              {items.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between py-3.5 text-sm transition-colors',
                        isActive
                          ? 'font-medium text-ink'
                          : 'text-ink-muted hover:text-ink'
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        className={cn(
                          'tabular-index text-xs',
                          isActive ? 'text-olive' : 'text-ink-subtle'
                        )}
                      >
                        0{index + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
