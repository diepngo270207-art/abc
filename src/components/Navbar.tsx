import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageView } from '../data/portfolioData';

interface NavbarProps {
  brandTitle: string;
  activeView: PageView;
  transitionKey: number;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenCustomize: () => void;
}

export function Navbar({
  brandTitle,
  activeView,
  transitionKey,
  onNavigate,
  onOpenCustomize,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [activeView, transitionKey]);

  const handleLink = (view: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  const navLinkClass = (isActive: boolean) =>
    `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
      isActive
        ? 'text-[var(--ink-primary)] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[var(--ink-primary)]'
        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--bg-page)]/92 backdrop-blur-md">
      {/* Subtle scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[var(--accent-gold)] transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      {/* Route transition shimmer sweep */}
      <div
        key={transitionKey}
        aria-hidden="true"
        className="cosmic-route-sweep pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent opacity-0"
      />

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-10">
        {/* Zone 1: Single-line personal brand wordmark */}
        <button
          type="button"
          onClick={() => handleLink('intro', 'top')}
          className="font-display text-xl font-semibold italic tracking-tight text-[var(--ink-primary)] whitespace-nowrap shrink-0"
        >
          {brandTitle}
        </button>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Điều hướng chính">
          <button
            type="button"
            onClick={() => handleLink('intro', 'top')}
            className={navLinkClass(activeView === 'intro')}
          >
            Trang chủ
          </button>
          <button
            type="button"
            onClick={() => handleLink('intro', 'about-me')}
            className="relative py-1 text-sm font-medium text-[var(--ink-secondary)] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[var(--ink-primary)]"
          >
            Hành trình
          </button>
          <button
            type="button"
            onClick={() => handleLink('projects')}
            className={navLinkClass(activeView === 'projects')}
          >
            Dự án
          </button>
          <button
            type="button"
            onClick={() => handleLink('conclusion')}
            className={navLinkClass(activeView === 'conclusion')}
          >
            Chiêm nghiệm
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCustomize}
            className="hidden rounded-[4px] bg-[var(--accent-button)] px-4 py-2 text-xs font-medium text-[var(--ink-on-dark)] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[var(--accent-button-hover)] md:inline-flex"
          >
            Tùy chỉnh
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--border-hairline)] text-[var(--ink-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down sheet */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-page)] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleLink('intro', 'top')}
              className="py-2 text-left text-sm font-medium text-[var(--ink-primary)]"
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => handleLink('intro', 'about-me')}
              className="py-2 text-left text-sm font-medium text-[var(--ink-secondary)]"
            >
              Hành trình cá nhân
            </button>
            <button
              type="button"
              onClick={() => handleLink('projects')}
              className="py-2 text-left text-sm font-medium text-[var(--ink-primary)]"
            >
              Dự án
            </button>
            <button
              type="button"
              onClick={() => handleLink('conclusion')}
              className="py-2 text-left text-sm font-medium text-[var(--ink-primary)]"
            >
              Chiêm nghiệm
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCustomize();
              }}
              className="mt-1 inline-flex w-full items-center justify-center rounded-[4px] bg-[var(--accent-button)] px-4 py-2.5 text-sm font-medium text-[var(--ink-on-dark)]"
            >
              Tùy chỉnh portfolio
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
