import React from 'react';
import { FolderTree, SearchCheck, Sparkles, KanbanSquare, BookOpenCheck, ShieldCheck } from 'lucide-react';

export function BinderClip({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-md ${className}`}
    >
      {/* Back wire handle */}
      <path
        d="M32 30V13C32 6.8 37.2 3 44 3C50.8 3 56 6.8 56 13V30"
        stroke="#C7C2BA"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M35 30V14C35 9.2 39 6 44 6C49 6 53 9.2 53 14V30"
        stroke="#8C8780"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Metallic clamp body */}
      <rect x="14" y="28" width="60" height="30" rx="4" fill="#6F6B66" />
      <rect x="16" y="30" width="56" height="10" rx="2" fill="#A5A099" />
      <rect x="14" y="50" width="60" height="8" rx="3" fill="#494642" />
      {/* Center notch & highlights */}
      <circle cx="28" cy="40" r="2.2" fill="#3B3835" />
      <circle cx="60" cy="40" r="2.2" fill="#3B3835" />
      {/* Front curved wire handle */}
      <path
        d="M27 38V22C27 16.5 34 11 44 11C54 11 61 16.5 61 22V38"
        stroke="#E4E0D9"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WashiTape({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 112 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-sm ${className}`}
    >
      <path
        d="M3 2L109 1L107 7L110 13L108 19L111 26L2 27L4 21L1 14L4 8L3 2Z"
        style={{ fill: 'var(--tape-bg)' }}
      />
      {/* Minimal floral dot motifs echoing the attached moodboard */}
      {[18, 42, 66, 90].map((cx, i) => {
        const cy = i % 2 === 0 ? 11 : 17;
        return (
          <g key={cx} style={{ fill: 'var(--tape-dot)' }} opacity="0.9">
            <circle cx={cx} cy={cy - 3.6} r="1.8" />
            <circle cx={cx + 3.4} cy={cy - 1.1} r="1.8" />
            <circle cx={cx + 2.1} cy={cy + 3} r="1.8" />
            <circle cx={cx - 2.1} cy={cy + 3} r="1.8" />
            <circle cx={cx - 3.4} cy={cy - 1.1} r="1.8" />
            <circle cx={cx} cy={cy} r="1.4" style={{ fill: 'var(--accent-gold)' }} />
          </g>
        );
      })}
    </svg>
  );
}

export function BarcodeGraphic({ className = '' }: { className?: string }) {
  const widths = [3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 1, 4, 2, 1, 2, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3, 2, 1];
  let x = 0;
  return (
    <svg
      viewBox="0 0 184 36"
      fill="none"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      {widths.map((w, idx) => {
        const rectX = x;
        x += w + (idx % 3 === 0 ? 3.2 : 2.1);
        return (
          <rect
            key={idx}
            x={rectX}
            y="2"
            width={w * 1.15}
            height={idx % 7 === 0 ? 32 : 28}
            rx="0.5"
            style={{ fill: 'var(--ink-primary)' }}
          />
        );
      })}
    </svg>
  );
}

export function EditorialStar({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 ${className}`}
    >
      <path
        d="M18 2L22.1 13.4L34 14.2L24.7 21.8L27.9 33.4L18 26.8L8.1 33.4L11.3 21.8L2 14.2L13.9 13.4L18 2Z"
        style={{ fill: light ? 'var(--bg-card)' : 'var(--accent-gold)' }}
      />
    </svg>
  );
}

export function CelestialOrbits({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 720"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer dashed orbit ring */}
      <g className="cosmic-orbit-slow">
        <circle
          cx="360"
          cy="360"
          r="310"
          stroke="#E5CF97"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeDasharray="5 11"
        />
        <circle cx="360" cy="50" r="4.5" fill="#F6F1D8" fillOpacity="0.72" />
        <circle cx="660" cy="435" r="3" fill="#E5CF97" fillOpacity="0.8" />
      </g>

      {/* Inner solid orbit ring */}
      <g className="cosmic-orbit-reverse">
        <circle
          cx="360"
          cy="360"
          r="228"
          stroke="#F6F1D8"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <circle cx="132" cy="360" r="3.5" fill="#E5CF97" fillOpacity="0.85" />
        <path
          d="M582 280L585 288L593 291L585 294L582 302L579 294L571 291L579 288L582 280Z"
          fill="#F6F1D8"
          fillOpacity="0.7"
        />
      </g>

      {/* Tilted elliptical orbit path */}
      <ellipse
        cx="360"
        cy="360"
        rx="340"
        ry="135"
        transform="rotate(-22 360 360)"
        stroke="#F6F1D8"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
    </svg>
  );
}

interface PortraitFrameProps {
  name: string;
  classCode: string;
  avatarDataUrl: string | null;
  aspectClass?: string;
  onClick?: () => void;
}

export function PortraitFrame({
  name,
  classCode,
  avatarDataUrl,
  aspectClass = 'aspect-[4/5]',
  onClick,
}: PortraitFrameProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div
      onClick={onClick}
      className={`relative w-full ${aspectClass} overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-sage-soft)] ${
        onClick ? 'cursor-pointer group' : ''
      }`}
    >
      {avatarDataUrl ? (
        <img
          src={avatarDataUrl}
          alt={`Chân dung của ${name}`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[50%_38%] transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-between p-4 grid-surface-sage">
          <div className="flex w-full items-center justify-between text-[10.5px] font-mono-tabular text-[var(--ink-secondary)]">
            <span>{classCode}</span>
            <span>2026</span>
          </div>

          <div className="relative flex flex-col items-center justify-center py-1">
            {/* Editorial stationery silhouette & monogram */}
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] shadow-sm sm:h-[104px] sm:w-[104px]">
              <div className="absolute inset-2 rounded-full border border-dashed border-[var(--accent-gold)]/70" />
              <span className="font-display text-3xl font-semibold italic tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                {initials || 'DP'}
              </span>
            </div>
            <p className="mt-3 text-center font-display text-base font-medium italic text-[var(--ink-primary)]">
              {name}
            </p>
            <p className="mt-0.5 text-center text-[11.5px] text-[var(--ink-secondary)]">
              Nhấn Tùy chỉnh để tải ảnh cá nhân
            </p>
          </div>

          <div className="w-full border-t border-[var(--border-hairline)] pt-2 text-center font-mono-tabular text-[10px] tracking-wider text-[var(--ink-muted)]">
            SỔ TAY SÁNG TẠO · PORTFOLIO
          </div>
        </div>
      )}
    </div>
  );
}

const LESSON_ICONS = [FolderTree, SearchCheck, Sparkles, KanbanSquare, BookOpenCheck, ShieldCheck];

export function ShowcaseFrameCard({
  lessonIndex,
  number,
  category,
  title,
  metric,
  onSelect,
}: {
  lessonIndex: number;
  number: string;
  category: string;
  title: string;
  metric: string;
  onSelect: () => void;
}) {
  const Icon = LESSON_ICONS[lessonIndex % LESSON_ICONS.length];

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex flex-col items-center text-center focus-visible:rounded-2xl"
    >
      {/* Vertical frame inspired directly by the attached moodboard's 3-frame showcase */}
      <div className="relative w-full max-w-[215px] rounded-[24px] border-[5px] border-[var(--bg-paper)] bg-[var(--bg-dark)] p-3 shadow-[0_16px_32px_-16px_rgba(32,18,12,0.45)] transition-transform duration-200 group-hover:-translate-y-1.5">
        <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[var(--bg-paper)]/30" />
        <div className="flex aspect-[9/14] flex-col justify-between rounded-[14px] p-4 text-left grid-surface-light border border-[var(--border-hairline)]">
          <div className="flex items-start justify-between">
            <span className="font-mono-tabular text-[11px] font-medium text-[var(--ink-muted)]">
              Bài {number}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-sage)] text-[var(--ink-primary)]">
              <Icon className="h-4 w-4" strokeWidth={1.8} />
            </div>
          </div>

          <div className="my-auto py-2">
            <p className="text-[11px] font-medium text-[var(--accent-gold)]">{category}</p>
            <h4 className="mt-1.5 font-display text-[17px] leading-snug font-semibold text-[var(--ink-primary)]">
              {title}
            </h4>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-2.5">
            <div className="flex items-center justify-between text-[11px] text-[var(--ink-secondary)]">
              <span className="font-medium">Xem chi tiết</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 font-mono-tabular text-xs font-medium text-[var(--ink-primary)]">
        {metric}
      </p>
      <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">{category}</p>
    </button>
  );
}
