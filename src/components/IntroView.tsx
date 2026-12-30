import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  HIGHLIGHTS_LIST,
  PALETTE_OPTIONS,
  type PageView,
  type PaletteId,
  type PortfolioData,
} from '../data/portfolioData';
import {
  BarcodeGraphic,
  BinderClip,
  CelestialOrbits,
  EditorialStar,
  PortraitFrame,
  WashiTape,
} from './ScrapbookArt';

interface IntroViewProps {
  data: PortfolioData;
  palette: PaletteId;
  cosmicEnabled: boolean;
  onToggleCosmic: () => void;
  onPaletteChange: (palette: PaletteId) => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenCustomize: () => void;
}

export function IntroView({
  data,
  palette,
  cosmicEnabled,
  onToggleCosmic,
  onPaletteChange,
  onNavigate,
  onOpenCustomize,
}: IntroViewProps) {
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0 });

  const handleHeroMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cosmicEnabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({
      rx: -py * 5,
      ry: px * 5.8,
    });
  };

  const handleHeroMouseLeave = () => {
    setHeroTilt({ rx: 0, ry: 0 });
  };

  const projectCountLabel = String(data.projects.length).padStart(2, '0');

  return (
    <div id="top">
      {/* HERO: Asymmetric Celestial Scrapbook Editorial Layout */}
      <section className="grid-surface-dark relative overflow-hidden border-b border-[var(--border-on-dark)] px-5 pb-9 pt-12 text-[var(--ink-on-dark)] sm:px-10 sm:pb-11 sm:pt-14 lg:pb-12 lg:pt-14">
        <CelestialOrbits className="absolute -right-28 -top-32 h-[520px] w-[520px] opacity-90 lg:-right-16 lg:-top-24 lg:h-[640px] lg:w-[640px]" />
        <CelestialOrbits className="absolute -bottom-48 -left-44 h-[440px] w-[440px] opacity-55" />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Expressive personal narrative */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[var(--ink-on-dark-muted)]">
                <EditorialStar light className="cosmic-twinkle h-3.5 w-3.5" />
                <span>{data.heroEyebrow}</span>
              </div>

              <h1
                className="mt-3.5 font-display text-[clamp(2.2rem,3.9vw,3.45rem)] font-semibold leading-[1.09] tracking-tight text-[var(--ink-on-dark)]"
                style={{ textWrap: 'balance' }}
              >
                {data.heroHeadline}
              </h1>

              <p className="mt-3 font-display text-lg italic text-[var(--bg-card)] sm:text-xl">
                {data.name}
                <span className="mx-2.5 text-[var(--ink-on-dark-muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="font-sans text-sm not-italic font-normal text-[var(--ink-on-dark-muted)] sm:text-[15px]">
                  {data.tagline}
                </span>
              </p>

              <p className="mt-4 max-w-xl text-[14.5px] leading-[1.7] text-[var(--ink-on-dark-muted)] sm:text-[15px]">
                {data.heroIntro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--bg-paper)]"
                >
                  <span>Khám phá dự án</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenCustomize}
                  className="inline-flex items-center rounded-[4px] border border-[var(--border-on-dark)] bg-transparent px-5 py-2.5 text-sm font-medium text-[var(--ink-on-dark)] transition-colors duration-200 hover:bg-white/10"
                >
                  Biến thành của riêng bạn
                </button>
              </div>
            </div>

            {/* Right: Layered tactile scrapbook collage with gentle 3D tilt */}
            <div className="flex justify-center pt-5 lg:col-span-5 lg:justify-end lg:pt-2">
              <div
                className="cosmic-card-tilt relative w-full max-w-[300px] sm:max-w-[320px]"
                onMouseMove={handleHeroMouseMove}
                onMouseLeave={handleHeroMouseLeave}
                style={{
                  transform: `perspective(1200px) rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
                }}
              >
                {/* Offset sage backing card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 inset-x-3 top-2.5 rounded-[8px] bg-[var(--bg-sage)]/88 rotate-[2.2deg]"
                />

                {/* Main butter-cream frame */}
                <div className="paper-card relative z-10 rounded-[8px] border border-[var(--border-hairline)] p-3.5 pb-4">
                  <PortraitFrame
                    name={data.name}
                    classCode={data.cohort}
                    avatarDataUrl={data.avatarDataUrl}
                    aspectClass="aspect-[5/4.5]"
                    onClick={onOpenCustomize}
                  />

                  <div className="mt-3 flex items-end justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
                    <div className="min-w-0">
                      <p className="font-display text-[13px] italic leading-snug text-[var(--ink-primary)]">
                        {data.noteQuote}
                      </p>
                      <p className="mt-0.5 font-mono-tabular text-[10.5px] text-[var(--ink-muted)] truncate">
                        {data.handle}
                      </p>
                    </div>
                    <BarcodeGraphic className="h-6 w-20 shrink-0 opacity-85" />
                  </div>
                </div>

                {/* Top metallic binder clip rendered AFTER paper-card so it always sits on top */}
                <BinderClip className="absolute -top-7 left-1/2 z-30 h-[50px] w-[70px] -translate-x-1/2" />

                {/* Floating star accent */}
                <EditorialStar light className="cosmic-twinkle-delayed absolute -left-4 top-14 z-20 h-6 w-6" />
              </div>
            </div>
          </div>

          {/* Full-width summary strip below split hero */}
          <div className="mt-9 grid grid-cols-1 gap-5 border-t border-[var(--border-on-dark)] pt-6 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[var(--ink-on-dark-muted)]">Kho dự án</p>
              <p className="mt-0.5 font-display text-xl font-semibold tabular-nums text-[var(--ink-on-dark)] sm:text-2xl">
                {projectCountLabel} Sản phẩm
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--ink-on-dark-muted)]">Bảng màu linh hoạt</p>
              <p className="mt-0.5 font-display text-xl font-semibold tabular-nums text-[var(--ink-on-dark)] sm:text-2xl">
                04 Sắc thái
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--ink-on-dark-muted)]">Chế độ xem dự án</p>
              <p className="mt-0.5 font-display text-xl font-semibold text-[var(--ink-on-dark)] sm:text-2xl">
                Lưới & Sổ tay
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FLEXIBLE PALETTE & COSMIC TOGGLE STRIP */}
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] px-5 py-3.5 sm:px-10 no-print">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-secondary)]">
            <span className="font-medium text-[var(--ink-primary)]">Phong cách linh hoạt</span>
            <span aria-hidden="true">·</span>
            <span>Đổi nhanh bảng màu & hiệu ứng không gian theo gu của bạn</span>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Chọn bảng màu portfolio">
            {PALETTE_OPTIONS.map((opt) => {
              const active = palette === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onPaletteChange(opt.id)}
                  className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? 'border-[var(--ink-primary)] bg-[var(--bg-card)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--ink-primary)]/45 hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="flex items-center -space-x-1" aria-hidden="true">
                    {opt.swatches.slice(0, 3).map((hex) => (
                      <span
                        key={hex}
                        className="inline-block h-2.5 w-2.5 rounded-full border border-white/70"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </span>
                  <span>{opt.name}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={onToggleCosmic}
              aria-pressed={cosmicEnabled}
              className={`inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                cosmicEnabled
                  ? 'border-[var(--accent-gold)] bg-[var(--bg-dark)] text-[var(--ink-on-dark)]'
                  : 'border-[var(--border-hairline)] bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{cosmicEnabled ? 'Bụi sao: Bật' : 'Bụi sao: Tắt'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 01: PERSONAL STORY + FLEXIBLE PROFILE SHEET */}
      <section id="about-me" className="scroll-mt-16 border-b border-[var(--border-hairline)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sage Graph-Grid: Clean Profile Specification Sheet (reversed visual balance!) */}
          <div className="grid-surface-sage order-2 px-6 py-16 sm:px-10 lg:order-1 lg:col-span-7 lg:px-12 lg:py-20">
            <div className="paper-sheet relative mx-auto max-w-2xl rounded-[6px] border border-[var(--border-hairline)] p-7 sm:p-9">
              <WashiTape className="absolute -top-3.5 left-8 h-7 w-28 -rotate-[1.5deg]" />

              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.1em] text-[var(--ink-muted)]">
                    Hồ sơ cá nhân
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)] sm:text-3xl">
                    Đôi nét về {data.signatureShort}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onOpenCustomize}
                  className="text-xs font-medium text-[var(--accent-gold)] underline-offset-4 transition-colors hover:underline"
                >
                  Chỉnh sửa thông tin
                </button>
              </div>

              <dl className="mt-7 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {data.profileRows.map((row) => {
                  let displayValue = row.value;
                  if (row.label === 'Lĩnh vực theo đuổi') displayValue = data.major;
                  if (row.label === 'Đơn vị học tập') displayValue = data.school;
                  if (row.label === 'Niên khóa') displayValue = data.cohort;
                  return (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-xs font-medium text-[var(--ink-muted)] sm:col-span-4">
                        {row.label}
                      </dt>
                      <dd className="text-[14px] leading-relaxed text-[var(--ink-primary)] sm:col-span-8">
                        {displayValue}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-6">
                <p className="text-xs font-medium text-[var(--ink-muted)]">Mối quan tâm</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {data.interests.join('  ·  ')}
                </p>
              </div>
            </div>
          </div>

          {/* Right Espresso Story Panel */}
          <div className="order-1 flex flex-col justify-between bg-[var(--bg-dark)] px-6 py-16 text-[var(--ink-on-dark)] sm:px-10 lg:order-2 lg:col-span-5 lg:px-12 lg:py-20">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium tracking-[0.12em] text-[var(--ink-on-dark-muted)]">
                  Câu chuyện nhỏ
                </p>
                <EditorialStar light className="cosmic-twinkle h-5 w-5 opacity-90" />
              </div>

              <p className="mt-8 font-display text-2xl italic text-[var(--ink-on-dark-muted)] sm:text-3xl">
                {data.bioGreeting}
              </p>
              <h3 className="mt-1 font-display text-4xl font-semibold italic leading-tight text-[var(--ink-on-dark)] sm:text-5xl">
                {data.signatureShort}
              </h3>

              <div className="mt-8 space-y-4 text-[15px] leading-[1.78] text-[var(--ink-on-dark-muted)]">
                <p>{data.bioParagraphOne}</p>
                <p>{data.bioParagraphTwo}</p>
              </div>
            </div>

            <div className="mt-10 flex items-end justify-between border-t border-[var(--border-on-dark)] pt-5 text-xs text-[var(--ink-on-dark-muted)]">
              <div className="space-y-1">
                <p className="font-mono-tabular">{data.handle}</p>
                <p>{data.email}</p>
              </div>
              <EditorialStar light className="cosmic-twinkle-delayed h-5 w-5 opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: 4 TILTED STICKY NOTES (Personal Compass / Principles) */}
      <section className="grid-surface-light border-b border-[var(--border-hairline)] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)]">
                Kim chỉ nam
              </p>
              <h2
                className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] text-[var(--ink-primary)]"
                style={{ textWrap: 'balance' }}
              >
                Bốn điều mình luôn giữ khi học tập và sáng tạo
              </h2>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <p className="text-xs font-medium tracking-[0.08em] text-[var(--ink-muted)]">
                Tinh thần làm việc
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                Chân thành · Ngăn nắp · Có chọn lọc
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {data.learningGoals.map((goal) => (
              <article
                key={goal.index}
                className={`sticky-note relative rounded-[3px] border border-[var(--border-hairline)] p-6 pt-8 ${goal.tiltClass}`}
              >
                <WashiTape className="absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2" />
                <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[var(--ink-muted)]">
                  <span>{goal.index}</span>
                  <span>{goal.label}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold italic text-[var(--ink-primary)]">
                  {goal.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.68] text-[var(--ink-secondary)]">
                  {goal.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: WHY THIS SPACE IS UNIQUE */}
      <section className="bg-[var(--bg-paper)] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)]">
              Điểm khác biệt
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15] text-[var(--ink-primary)]"
              style={{ textWrap: 'balance' }}
            >
              Một không gian mở, dễ biến hóa theo hành trình của bạn
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--border-hairline)] pt-10 md:grid-cols-3 md:gap-8">
            {HIGHLIGHTS_LIST.map((item) => (
              <div key={item.index} className="flex flex-col">
                <span className="font-display text-3xl font-semibold italic text-[var(--accent-gold)]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-8">
            <p className="text-sm text-[var(--ink-secondary)]">
              Tất cả dự án và ghi chú đều có thể chỉnh sửa trực tiếp ngay trong bảng Tùy chỉnh.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--accent-button)] px-5 py-2.5 text-sm font-medium text-[var(--ink-on-dark)] transition-colors duration-200 hover:bg-[var(--accent-button-hover)]"
              >
                <span>Mở không gian dự án</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('conclusion')}
                className="inline-flex items-center rounded-[4px] border border-[var(--border-hairline)] px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors duration-200 hover:bg-[var(--bg-card)]"
              >
                Đọc góc Chiêm nghiệm
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
