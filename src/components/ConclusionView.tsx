import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import {
  LESSONS_LEARNED,
  NEXT_CHAPTER_STEPS,
  REFLECTION_PILLARS,
  type PageView,
  type PortfolioData,
} from '../data/portfolioData';
import { CelestialOrbits, EditorialStar, WashiTape } from './ScrapbookArt';

interface ConclusionViewProps {
  data: PortfolioData;
  onUpdateNote: (note: string) => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export function ConclusionView({ data, onUpdateNote, onNavigate }: ConclusionViewProps) {
  const [aiModalOpen, setAiModalOpen] = useState(false);

  useEffect(() => {
    if (!aiModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAiModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aiModalOpen]);

  return (
    <div id="top">
      {/* HERO: Personal Reflection on dark espresso graph grid */}
      <section className="grid-surface-dark relative overflow-hidden border-b border-[var(--border-on-dark)] px-5 py-16 text-[var(--ink-on-dark)] sm:px-8 lg:py-20">
        <CelestialOrbits className="absolute -right-36 -top-36 h-[520px] w-[520px] opacity-75" />
        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[var(--ink-on-dark-muted)]">
            <EditorialStar light className="cosmic-twinkle h-4 w-4" />
            <span>Góc chiêm nghiệm · {data.cohort}</span>
          </div>

          <h1
            className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.1] text-[var(--ink-on-dark)]"
            style={{ textWrap: 'balance' }}
          >
            Nhìn lại để bước tiếp vững vàng và đúng chất riêng
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.75] text-[var(--ink-on-dark-muted)]">
            Một portfolio không nhất thiết phải hoàn hảo ngay từ đầu. Giá trị lớn nhất nằm ở việc
            mình dám nhìn lại quá trình, giữ lại những thói quen tốt và luôn mở lòng với những ý
            tưởng mới.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border-on-dark)] pt-8 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[var(--ink-on-dark-muted)]">Dự án đã ghi lại</p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[var(--ink-on-dark)]">
                {String(data.projects.length).padStart(2, '0')} Sản phẩm
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--ink-on-dark-muted)]">Bài học giữ lại</p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[var(--ink-on-dark)]">
                04 Giá trị
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--ink-on-dark-muted)]">Chủ nhân portfolio</p>
              <p className="mt-1 font-display text-2xl font-semibold text-[var(--ink-on-dark)]">
                {data.name}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: 4 Sticky Notes */}
      <section className="grid-surface-light border-b border-[var(--border-hairline)] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)]">
            Những điều mình mang theo
          </p>
          <h2
            className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15] text-[var(--ink-primary)]"
            style={{ textWrap: 'balance' }}
          >
            Bốn bài học nhỏ nhưng đi cùng mình lâu dài
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {REFLECTION_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className={`sticky-note relative rounded-[3px] border border-[var(--border-hairline)] p-6 pt-8 ${pillar.tiltClass}`}
              >
                <WashiTape className="absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2" />
                <p className="text-[11px] font-mono-tabular text-[var(--ink-muted)]">
                  {pillar.index} · {pillar.ref}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.68] text-[var(--ink-secondary)]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Lessons + Live Personal Journal Slip */}
      <section className="grid-surface-sage border-b border-[var(--border-hairline)] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium tracking-[0.12em] text-[var(--ink-secondary)]">
            Tự đối thoại
          </p>
          <h2
            className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15] text-[var(--ink-primary)]"
            style={{ textWrap: 'balance' }}
          >
            Điều mình rút ra và trang nhật ký của riêng bạn
          </h2>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {LESSONS_LEARNED.map((item) => (
                <article
                  key={item.index}
                  className="paper-sheet rounded-[6px] border border-[var(--border-hairline)] p-6"
                >
                  <p className="font-mono-tabular text-xs font-medium text-[var(--accent-gold)]">
                    Ghi chép {item.index}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.problem}
                  </p>
                  <p className="mt-3 border-t border-[var(--border-hairline)] pt-3 text-sm leading-relaxed text-[var(--ink-primary)]">
                    <span className="font-medium">Hướng đi mới: </span>
                    {item.solution}
                  </p>
                </article>
              ))}
            </div>

            {/* Interactive editable personal journal card */}
            <aside className="flex flex-col justify-between rounded-[6px] bg-[var(--bg-dark)] p-8 text-[var(--ink-on-dark)] shadow-md lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium tracking-[0.1em] text-[var(--ink-on-dark-muted)]">
                    Nhật ký ngắn (Tự động lưu)
                  </p>
                  <EditorialStar light className="cosmic-twinkle-delayed h-5 w-5" />
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-[var(--ink-on-dark)]">
                  Lời nhắn cho chính mình sau hành trình này
                </h3>

                <label htmlFor="personal-journal-textarea" className="sr-only">
                  Ghi chú cá nhân
                </label>
                <textarea
                  id="personal-journal-textarea"
                  rows={7}
                  value={data.personalJournalNote}
                  onChange={(e) => onUpdateNote(e.target.value)}
                  className="mt-5 w-full resize-none rounded-[6px] border border-[var(--border-on-dark)] bg-black/20 p-4 font-display text-[16px] italic leading-relaxed text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-muted)]/60"
                  placeholder="Viết vài dòng cảm nhận hoặc mục tiêu của riêng bạn ở đây..."
                />
              </div>

              <p className="mt-6 border-t border-[var(--border-on-dark)] pt-5 text-xs text-[var(--ink-on-dark-muted)]">
                Bạn có thể gõ trực tiếp vào khung trên để viết lời tổng kết theo giọng văn của riêng
                mình. Nội dung sẽ tự lưu trên trình duyệt.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 3: Next Chapter */}
      <section className="bg-[var(--bg-paper)] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)]">
              Chặng kế tiếp
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15] text-[var(--ink-primary)]">
              Những điều mình muốn làm tiếp theo
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--border-hairline)] pt-10 md:grid-cols-3 md:gap-8">
            {NEXT_CHAPTER_STEPS.map((step) => (
              <div key={step.index}>
                <span className="font-display text-3xl font-semibold italic text-[var(--accent-gold)]">
                  {step.index}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-8">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại Dự án</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setAiModalOpen(true)}
                className="rounded-[4px] border border-[var(--ink-primary)]/35 px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-card)]"
              >
                Ghi chú minh bạch
              </button>
              <button
                type="button"
                onClick={() => onNavigate('intro', 'top')}
                className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--accent-button)] px-5 py-2.5 text-sm font-medium text-[var(--ink-on-dark)] transition-colors hover:bg-[var(--accent-button-hover)]"
              >
                <span>Về Trang chủ</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {aiModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-disclosure-title"
          onClick={() => setAiModalOpen(false)}
        >
          <div
            className="paper-card relative w-full max-w-lg rounded-[8px] border border-[var(--border-hairline)] p-7 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Đóng thông báo"
              onClick={() => setAiModalOpen(false)}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-sage-soft)] hover:text-[var(--ink-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)]">
              Minh bạch sáng tạo
            </p>
            <h3
              id="ai-disclosure-title"
              className="mt-2 pr-8 font-display text-2xl font-semibold text-[var(--ink-primary)]"
            >
              Ghi chú sử dụng công cụ hỗ trợ
            </h3>
            <p className="mt-4 text-[14.5px] leading-[1.75] text-[var(--ink-secondary)]">
              {data.aiNoteStatement}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setAiModalOpen(false)}
                className="rounded-[4px] bg-[var(--accent-button)] px-5 py-2 text-sm font-medium text-[var(--ink-on-dark)] transition-colors hover:bg-[var(--accent-button-hover)]"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
