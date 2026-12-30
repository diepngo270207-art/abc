import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  LayoutGrid,
  List,
  Plus,
  Printer,
  X,
} from 'lucide-react';
import type {
  PageView,
  PortfolioData,
  ProjectItem,
  ProjectLayoutMode,
} from '../data/portfolioData';
import { EditorialStar } from './ScrapbookArt';

interface ProjectsViewProps {
  data: PortfolioData;
  layoutMode: ProjectLayoutMode;
  onLayoutModeChange: (mode: ProjectLayoutMode) => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenProjectEditor: () => void;
}

export function ProjectsView({
  data,
  layoutMode,
  onLayoutModeChange,
  onNavigate,
  onOpenProjectEditor,
}: ProjectsViewProps) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    data.projects[0] ? [data.projects[0].id] : []
  );
  const [activeLessonId, setActiveLessonId] = useState<string>(data.projects[0]?.id ?? '');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!modalProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModalProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalProject]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(data.projects.map((p) => p.category)));
    return ['Tất cả', ...unique];
  }, [data.projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Tất cả') return data.projects;
    return data.projects.filter((p) => p.category === selectedCategory);
  }, [data.projects, selectedCategory]);

  const activeIndex = useMemo(
    () => Math.max(0, filteredProjects.findIndex((p) => p.id === activeLessonId)),
    [filteredProjects, activeLessonId]
  );

  const allOpen =
    filteredProjects.length > 0 && filteredProjects.every((p) => openIds.includes(p.id));

  const toggleProject = (id: string) => {
    setActiveLessonId(id);
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds([]);
    } else {
      setOpenIds(filteredProjects.map((p) => p.id));
    }
  };

  const stepLesson = (direction: -1 | 1) => {
    if (filteredProjects.length === 0) return;
    const nextIdx = (activeIndex + direction + filteredProjects.length) % filteredProjects.length;
    const nextProject = filteredProjects[nextIdx];
    setActiveLessonId(nextProject.id);
    setOpenIds((prev) => (prev.includes(nextProject.id) ? prev : [...prev, nextProject.id]));
    requestAnimationFrame(() => {
      document.getElementById(nextProject.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const countText = String(data.projects.length).padStart(2, '0');

  return (
    <div id="top" className="flex flex-col">
      {/* EDITORIAL HERO STRIP (Variation 4: clean horizontal header without floating mockup cards) */}
      <section className="grid-surface-sage border-b border-[var(--border-hairline)] px-5 py-9 sm:px-10 sm:py-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <div>
            <div className="mb-1.5 flex items-center gap-2 font-mono-tabular text-[11.5px] font-medium tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
              <EditorialStar className="cosmic-twinkle h-3.5 w-3.5" />
              <span>Không gian lưu trữ · {countText} sản phẩm</span>
            </div>

            <h1
              className="font-display text-[clamp(2rem,3.6vw,2.85rem)] font-semibold leading-[1.1] text-[var(--ink-primary)]"
              style={{ textWrap: 'balance' }}
            >
              Góc dự án của {data.signatureShort}
            </h1>

            <p className="mt-2 max-w-[540px] text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
              Bạn có thể xem nhanh theo dạng lưới sáng tạo hoặc mở rộng dạng sổ tay chi tiết, lọc
              theo chủ đề và tự do thêm bớt dự án của riêng mình.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenProjectEditor}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[var(--accent-button)] px-4.5 py-2.5 text-xs font-medium text-[var(--ink-on-dark)] whitespace-nowrap transition-colors duration-200 hover:bg-[var(--accent-button-hover)]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Thêm / sửa dự án</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--ink-primary)]/30 bg-[var(--bg-paper)] px-4.5 py-2.5 text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap transition-colors duration-200 hover:bg-[var(--bg-card)]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>In PDF</span>
            </button>
          </div>
        </div>
      </section>

      {/* FILTER CONTROLS STRIP */}
      <div className="sticky top-16 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)]/98 backdrop-blur-md no-print">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-2.5 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-[4px] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? 'bg-[var(--accent-button)] text-[var(--ink-on-dark)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Segmented View Switcher & Expand All */}
          <div className="flex items-center gap-2 shrink-0">
            {layoutMode === 'journal' && (
              <button
                type="button"
                onClick={toggleAll}
                className="rounded-[4px] border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] whitespace-nowrap transition-colors hover:bg-[var(--bg-card)]"
              >
                {allOpen ? 'Thu gọn' : 'Mở tất cả'}
              </button>
            )}

            <div className="inline-flex rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-page)] p-0.5">
              <button
                type="button"
                onClick={() => onLayoutModeChange('gallery')}
                className={`inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  layoutMode === 'gallery'
                    ? 'bg-[var(--bg-card)] font-semibold text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Lưới</span>
              </button>
              <button
                type="button"
                onClick={() => onLayoutModeChange('journal')}
                className={`inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  layoutMode === 'journal'
                    ? 'bg-[var(--bg-card)] font-semibold text-[var(--ink-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Sổ tay</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT: Scrapbook-style Cards with Thick Espresso Shell */}
      <section className="grid-surface-light flex-1 px-5 pb-16 pt-10 sm:px-10 sm:pt-11">
        <div className="mx-auto max-w-[1440px]">
          {filteredProjects.length === 0 ? (
            <div className="paper-sheet mx-auto max-w-lg rounded-[8px] border border-[var(--border-hairline)] p-10 text-center">
              <p className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                Chưa có dự án nào trong mục này
              </p>
              <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                Hãy bấm thêm dự án mới để bắt đầu xây dựng bộ sưu tập của riêng bạn.
              </p>
              <button
                type="button"
                onClick={onOpenProjectEditor}
                className="mt-5 inline-flex items-center gap-2 rounded-[4px] bg-[var(--accent-button)] px-5 py-2.5 text-sm font-medium text-[var(--ink-on-dark)]"
              >
                <Plus className="h-4 w-4" />
                <span>Thêm dự án đầu tiên</span>
              </button>
            </div>
          ) : layoutMode === 'gallery' ? (
            /* VARIATION 4: Uniform 3-Column Scrapbook Cards with Thick Dark Border Shell */
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setModalProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setModalProject(project);
                    }
                  }}
                  className="group flex cursor-pointer flex-col rounded-[22px] border-[5px] border-[var(--bg-dark)] bg-[var(--bg-dark)] p-2.5 shadow-[0_16px_32px_-16px_rgba(32,18,12,0.45)] transition-transform duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-gold)]"
                >
                  <div className="flex h-full flex-col justify-between rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
                    <div>
                      <div className="mb-3.5 flex items-center justify-between gap-3">
                        <span className="font-mono-tabular text-[11.5px] font-semibold tracking-[0.04em] text-[var(--accent-gold)]">
                          {project.number} · {project.timeframe}
                        </span>
                        <span className="text-[11.5px] font-medium text-[var(--ink-muted)] truncate">
                          {project.category}
                        </span>
                      </div>

                      <h2 className="font-display text-[1.25rem] font-semibold leading-[1.35] text-[var(--ink-primary)]">
                        {project.title}
                      </h2>

                      <p className="mt-2.5 text-[14px] leading-[1.62] text-[var(--ink-secondary)]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
                      <span className="max-w-[75%] truncate text-xs text-[var(--ink-muted)]">
                        {project.tools.join(' · ')}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] transition-transform duration-200 group-hover:translate-x-0.5">
                        <span>Xem</span>
                        <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* JOURNAL ACCORDION MODE */
            <div className="mx-auto max-w-5xl space-y-5">
              {filteredProjects.map((project) => {
                const isOpen = openIds.includes(project.id);
                return (
                  <article
                    key={project.id}
                    id={project.id}
                    className="paper-sheet scroll-mt-36 rounded-[10px] border border-[var(--border-hairline)]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleProject(project.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                          <span className="font-mono-tabular font-semibold text-[var(--accent-gold)]">
                            Dự án {project.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.timeframe}</span>
                        </div>

                        <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-[var(--ink-primary)] sm:text-2xl">
                          {project.title}
                        </h2>

                        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {project.summary}
                        </p>
                      </div>

                      <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--ink-primary)]">
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <div className="accordion-panel" data-open={isOpen}>
                      <div className="accordion-inner">
                        <div className="border-t border-[var(--border-hairline)] px-6 pb-7 pt-6 sm:px-7">
                          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                            <div className="md:col-span-5">
                              <h3 className="font-display text-lg font-semibold italic text-[var(--ink-primary)]">
                                Điều mình hướng tới
                              </h3>
                              <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
                                {project.objective}
                              </p>
                            </div>

                            <div className="md:col-span-7">
                              <h3 className="font-display text-lg font-semibold italic text-[var(--ink-primary)]">
                                Cách mình thực hiện
                              </h3>
                              <ol className="mt-2.5 space-y-2.5 text-[14.5px] leading-[1.65] text-[var(--ink-secondary)]">
                                {project.steps.map((step, stepIdx) => (
                                  <li key={stepIdx} className="flex gap-3">
                                    <span className="shrink-0 pt-1 font-mono-tabular text-xs font-medium text-[var(--accent-gold)]">
                                      0{stepIdx + 1}.
                                    </span>
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          </div>

                          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 sm:flex-row sm:items-center">
                            <p className="text-xs text-[var(--ink-muted)]">
                              {project.tools.join('  ·  ')}
                            </p>

                            <a
                              href={project.evidenceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--accent-button)] px-4 py-2 text-xs font-medium text-[var(--ink-on-dark)] whitespace-nowrap transition-colors hover:bg-[var(--accent-button-hover)]"
                            >
                              <span>{project.evidenceLabel}</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Bottom Navigation Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-7">
            <button
              type="button"
              onClick={() => onNavigate('intro', 'top')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Về Trang chủ</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('conclusion')}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--accent-button)] px-5 py-2.5 text-sm font-medium text-[var(--ink-on-dark)] transition-colors hover:bg-[var(--accent-button-hover)]"
            >
              <span>Sang góc Chiêm nghiệm</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FLOATING QUICK-PAGER (only in journal mode when expanded) */}
      {layoutMode === 'journal' && openIds.length > 0 && filteredProjects.length > 1 && (
        <div className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2 no-print">
          <div className="flex items-center gap-2 rounded-[6px] border border-[var(--border-on-dark)] bg-[var(--bg-dark)] px-3 py-2 text-xs text-[var(--ink-on-dark)] shadow-lg">
            <button
              type="button"
              onClick={() => stepLesson(-1)}
              className="inline-flex items-center gap-1 px-2 py-1 text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Trước</span>
            </button>
            <span className="border-x border-[var(--border-on-dark)] px-3 font-mono-tabular whitespace-nowrap">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredProjects.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => stepLesson(1)}
              className="inline-flex items-center gap-1 px-2 py-1 text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] whitespace-nowrap"
            >
              <span>Tiếp</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* GALLERY DETAIL LIGHTBOX MODAL */}
      {modalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setModalProject(null)}
        >
          <div
            className="paper-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[16px] border-[4px] border-[var(--bg-dark)] p-7 sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Đóng chi tiết dự án"
              onClick={() => setModalProject(null)}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-sage-soft)] hover:text-[var(--ink-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono-tabular text-xs font-medium text-[var(--accent-gold)]">
              Dự án {modalProject.number} · {modalProject.category} · {modalProject.timeframe}
            </p>
            <h2
              id="project-modal-title"
              className="mt-2 pr-8 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl"
            >
              {modalProject.title}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
              {modalProject.summary}
            </p>

            <div className="mt-6 space-y-6 border-t border-[var(--border-hairline)] pt-6">
              <div>
                <h3 className="font-display text-lg font-semibold italic text-[var(--ink-primary)]">
                  Điều mình hướng tới
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {modalProject.objective}
                </p>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold italic text-[var(--ink-primary)]">
                  Cách mình thực hiện
                </h3>
                <ol className="mt-2 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {modalProject.steps.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="shrink-0 pt-0.5 font-mono-tabular text-xs font-medium text-[var(--accent-gold)]">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-[var(--ink-muted)]">{modalProject.tools.join(' · ')}</p>
              <a
                href={modalProject.evidenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[var(--accent-button)] px-5 py-2.5 text-xs font-medium text-[var(--ink-on-dark)] hover:bg-[var(--accent-button-hover)]"
              >
                <span>{modalProject.evidenceLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
