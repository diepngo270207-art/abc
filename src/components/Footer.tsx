import React from 'react';
import { ArrowUp } from 'lucide-react';
import type { PageView, PortfolioData } from '../data/portfolioData';

interface FooterProps {
  data: PortfolioData;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export function Footer({ data, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border-on-dark)] bg-[var(--bg-dark)] px-5 py-10 text-[var(--ink-on-dark)] sm:px-10">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-2xl font-semibold italic text-[var(--ink-on-dark)]">
              {data.brandTitle}
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
              {data.tagline}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-on-dark-muted)]">
              {data.major} · {data.school} · {data.cohort}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => onNavigate('intro', 'top')}
              className="text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--ink-on-dark)] whitespace-nowrap"
            >
              Trang chủ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--ink-on-dark)] whitespace-nowrap"
            >
              Dự án
            </button>
            <button
              type="button"
              onClick={() => onNavigate('conclusion')}
              className="text-[var(--ink-on-dark-muted)] transition-colors hover:text-[var(--ink-on-dark)] whitespace-nowrap"
            >
              Chiêm nghiệm
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-[var(--ink-on-dark)] transition-opacity hover:opacity-80 whitespace-nowrap"
            >
              <span>Lên đầu trang</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-on-dark)] pt-6 text-xs text-[var(--ink-on-dark-muted)]">
          © 2026 {data.name} — Portfolio cá nhân. {data.handle}
        </div>
      </div>
    </footer>
  );
}
