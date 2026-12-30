import React, { useEffect, useRef, useState } from 'react';
import { Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import {
  PALETTE_OPTIONS,
  type PaletteId,
  type PortfolioData,
  type ProjectItem,
} from '../data/portfolioData';

export type DrawerTab = 'theme' | 'profile' | 'projects';

interface CustomizeDrawerProps {
  open: boolean;
  initialTab?: DrawerTab;
  data: PortfolioData;
  palette: PaletteId;
  cosmicEnabled: boolean;
  onToggleCosmic: () => void;
  onClose: () => void;
  onUpdateData: (next: PortfolioData) => void;
  onPaletteChange: (palette: PaletteId) => void;
  onReset: () => void;
}

export function CustomizeDrawer({
  open,
  initialTab = 'theme',
  data,
  palette,
  cosmicEnabled,
  onToggleCosmic,
  onClose,
  onUpdateData,
  onPaletteChange,
  onReset,
}: CustomizeDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [confirmReset, setConfirmReset] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
    } else {
      setConfirmReset(false);
      setUploadError(null);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) => {
    onUpdateData({ ...data, [key]: value });
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onUpdateData({
      ...data,
      projects: data.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const addProject = () => {
    const nextNum = String(data.projects.length + 1).padStart(2, '0');
    const newItem: ProjectItem = {
      id: `du-an-${Date.now()}`,
      number: nextNum,
      category: 'Dự án mới',
      timeframe: '2026',
      title: `Sản phẩm sáng tạo ${nextNum}`,
      summary: 'Mô tả ngắn gọn về ý tưởng, bối cảnh và giá trị chính của dự án này.',
      objective: 'Ghi lại mục tiêu bạn muốn đạt được khi thực hiện dự án.',
      steps: [
        'Lên ý tưởng và thu thập tư liệu ban đầu.',
        'Thực hiện bản nháp, góp ý và chỉnh sửa hoàn thiện.',
        'Đúc kết bài học và chia sẻ kết quả.',
      ],
      tools: ['Công cụ của bạn'],
      highlightMetric: 'Mới cập nhật',
      evidenceUrl: 'https://drive.google.com/',
      evidenceLabel: 'Mở tài liệu minh chứng',
    };
    onUpdateData({
      ...data,
      projects: [...data.projects, newItem],
    });
  };

  const removeProject = (id: string) => {
    const remaining = data.projects
      .filter((p) => p.id !== id)
      .map((p, idx) => ({ ...p, number: String(idx + 1).padStart(2, '0') }));
    onUpdateData({
      ...data,
      projects: remaining,
    });
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Vui lòng chọn tệp hình ảnh (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setUploadError('Dung lượng ảnh tối đa 2.5MB để lưu mượt trên trình duyệt.');
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('avatarDataUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const inputClass =
    'mt-1 w-full rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-paper)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Tùy chỉnh Portfolio"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-page)] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[var(--border-hairline)] px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[var(--ink-muted)]">Cá nhân hóa hoàn toàn</p>
            <h2 className="mt-0.5 font-display text-2xl font-semibold text-[var(--ink-primary)]">
              Tùy chỉnh Portfolio
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng tùy chỉnh"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-card)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="flex gap-1 border-b border-[var(--border-hairline)] bg-[var(--bg-paper)] px-6 py-2.5">
          {(
            [
              { id: 'theme', label: 'Giao diện & Ảnh' },
              { id: 'profile', label: 'Hồ sơ' },
              { id: 'projects', label: `Dự án (${data.projects.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-[4px] px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                tab === item.id
                  ? 'bg-[var(--accent-button)] text-[var(--ink-on-dark)]'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {tab === 'theme' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  Chọn bảng màu chủ đạo
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  Thay đổi toàn bộ sắc thái trang web chỉ với một lần chạm.
                </p>

                <div className="mt-4 space-y-2.5">
                  {PALETTE_OPTIONS.map((opt) => {
                    const active = palette === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onPaletteChange(opt.id)}
                        className={`flex w-full items-center justify-between gap-4 rounded-[6px] border p-3.5 text-left transition-colors ${
                          active
                            ? 'border-[var(--ink-primary)] bg-[var(--bg-card)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-paper)] hover:border-[var(--ink-primary)]/40'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-[var(--ink-primary)]">
                            {opt.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                            {opt.description}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center -space-x-1" aria-hidden="true">
                          {opt.swatches.map((hex) => (
                            <span
                              key={hex}
                              className="inline-block h-5 w-5 rounded-full border border-white/80 shadow-xs"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-6">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">Ảnh chân dung</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  Tải ảnh riêng của bạn từ máy để thay vào khung ảnh trang chủ.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--accent-button)] px-4 py-2 text-xs font-medium text-[var(--ink-on-dark)] hover:bg-[var(--accent-button-hover)]"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Tải ảnh lên</span>
                  </button>

                  {data.avatarDataUrl && (
                    <button
                      type="button"
                      onClick={() => updateField('avatarDataUrl', null)}
                      className="rounded-[4px] border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    >
                      Dùng chữ viết tắt
                    </button>
                  )}
                </div>

                {uploadError && (
                  <p className="mt-2 text-xs font-medium text-red-700">{uploadError}</p>
                )}
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                      Hiệu ứng hạt lấp lánh vũ trụ
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      Bụi sao, chòm sao theo con trỏ chuột và hiệu ứng nghiêng nhẹ 3D ở trang chủ.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleCosmic}
                    aria-pressed={cosmicEnabled}
                    className={`rounded-[4px] border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      cosmicEnabled
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-button)] text-[var(--ink-on-dark)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {cosmicEnabled ? 'Đang bật' : 'Đang tắt'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                    Tên thương hiệu góc trái
                  </label>
                  <input
                    type="text"
                    value={data.brandTitle}
                    onChange={(e) => updateField('brandTitle', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                    Tên gọi ngắn
                  </label>
                  <input
                    type="text"
                    value={data.signatureShort}
                    onChange={(e) => updateField('signatureShort', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Họ và tên đầy đủ
                </label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Dòng mô tả ngắn (Tagline)
                </label>
                <input
                  type="text"
                  value={data.tagline}
                  onChange={(e) => updateField('tagline', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Tiêu đề lớn trang chủ
                </label>
                <input
                  type="text"
                  value={data.heroHeadline}
                  onChange={(e) => updateField('heroHeadline', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Đoạn mở đầu
                </label>
                <textarea
                  rows={3}
                  value={data.heroIntro}
                  onChange={(e) => updateField('heroIntro', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                    Ngành / Lĩnh vực
                  </label>
                  <input
                    type="text"
                    value={data.major}
                    onChange={(e) => updateField('major', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                    Niên khóa / Năm
                  </label>
                  <input
                    type="text"
                    value={data.cohort}
                    onChange={(e) => updateField('cohort', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Trường / Đơn vị
                </label>
                <input
                  type="text"
                  value={data.school}
                  onChange={(e) => updateField('school', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Câu châm ngôn dưới ảnh
                </label>
                <input
                  type="text"
                  value={data.noteQuote}
                  onChange={(e) => updateField('noteQuote', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Sở thích / Thế mạnh (ngăn cách bằng dấu phẩy)
                </label>
                <input
                  type="text"
                  value={data.interests.join(', ')}
                  onChange={(e) =>
                    updateField(
                      'interests',
                      e.target.value
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean)
                    )
                  }
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                    Handle mạng xã hội
                  </label>
                  <input
                    type="text"
                    value={data.handle}
                    onChange={(e) => updateField('handle', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--ink-secondary)]">
                    Email liên hệ
                  </label>
                  <input
                    type="email"
                    value={data.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  Chỉnh sửa trực tiếp tên, nhóm chủ đề, mô tả và đường dẫn từng dự án.
                </p>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] bg-[var(--accent-button)] px-3 py-1.5 text-xs font-medium text-[var(--ink-on-dark)] hover:bg-[var(--accent-button-hover)]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Thêm</span>
                </button>
              </div>

              {data.projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-medium text-[var(--accent-gold)]">
                      Dự án {project.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeProject(project.id)}
                      aria-label={`Xóa dự án ${project.number}`}
                      className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] transition-colors hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Xóa</span>
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[var(--ink-muted)]">
                      Tên dự án
                    </label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => updateProject(project.id, { title: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-[var(--ink-muted)]">
                        Chủ đề
                      </label>
                      <input
                        type="text"
                        value={project.category}
                        onChange={(e) => updateProject(project.id, { category: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[var(--ink-muted)]">
                        Thời gian
                      </label>
                      <input
                        type="text"
                        value={project.timeframe}
                        onChange={(e) => updateProject(project.id, { timeframe: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[var(--ink-muted)]">
                      Tóm tắt ngắn
                    </label>
                    <textarea
                      rows={2}
                      value={project.summary}
                      onChange={(e) => updateProject(project.id, { summary: e.target.value })}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[var(--ink-muted)]">
                      Link tài liệu / minh chứng
                    </label>
                    <input
                      type="url"
                      value={project.evidenceUrl}
                      onChange={(e) => updateProject(project.id, { evidenceUrl: e.target.value })}
                      placeholder="https://drive.google.com/..."
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-paper)] px-6 py-4">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="rounded-[4px] bg-[var(--ink-primary)] px-3 py-1.5 text-xs font-medium text-[var(--ink-on-dark)]"
              >
                Xác nhận đặt lại
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                Hủy
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Khôi phục mặc định</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-[4px] bg-[var(--accent-button)] px-5 py-2 text-xs font-medium text-[var(--ink-on-dark)] hover:bg-[var(--accent-button-hover)]"
          >
            Hoàn tất
          </button>
        </div>
      </div>
    </div>
  );
}
