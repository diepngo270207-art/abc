import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_PORTFOLIO_DATA,
  type PageView,
  type PaletteId,
  type PortfolioData,
  type ProjectLayoutMode,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { IntroView } from './components/IntroView';
import { ProjectsView } from './components/ProjectsView';
import { ConclusionView } from './components/ConclusionView';
import { CustomizeDrawer, type DrawerTab } from './components/CustomizeDrawer';
import { Footer } from './components/Footer';
import { CosmicCursorCanvas } from './components/CosmicCursorCanvas';

const STORAGE_DATA_KEY = 'personal-portfolio-data-v2';
const STORAGE_PALETTE_KEY = 'personal-portfolio-palette-v2';
const STORAGE_COSMIC_KEY = 'personal-portfolio-cosmic-v2';
const STORAGE_LAYOUT_KEY = 'personal-portfolio-layout-v2';

const OLD_BIO_ONE =
  'Mình yêu thích sự chỉn chu trong cách sắp xếp thông tin, những bảng màu ấm áp lấy cảm hứng từ sổ tay giấy và cảm giác khám phá những công cụ sáng tạo mới.';
const OLD_BIO_TWO =
  'Với mình, một portfolio đẹp không chỉ nằm ở giao diện bắt mắt, mà còn ở câu chuyện thật đằng sau từng sản phẩm, cách mình học hỏi từ sai sót và tinh thần chủ động làm mới bản thân.';

function loadInitialData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_DATA_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      avatarDataUrl: parsed.avatarDataUrl || DEFAULT_PORTFOLIO_DATA.avatarDataUrl,
      major:
        !parsed.major || parsed.major === 'Chuyên ngành của bạn'
          ? DEFAULT_PORTFOLIO_DATA.major
          : parsed.major,
      school:
        !parsed.school || parsed.school === 'Trường Đại học của bạn'
          ? DEFAULT_PORTFOLIO_DATA.school
          : parsed.school,
      bioParagraphOne:
        !parsed.bioParagraphOne || parsed.bioParagraphOne === OLD_BIO_ONE
          ? DEFAULT_PORTFOLIO_DATA.bioParagraphOne
          : parsed.bioParagraphOne,
      bioParagraphTwo:
        !parsed.bioParagraphTwo || parsed.bioParagraphTwo === OLD_BIO_TWO
          ? DEFAULT_PORTFOLIO_DATA.bioParagraphTwo
          : parsed.bioParagraphTwo,
      profileRows: Array.isArray(parsed.profileRows)
        ? parsed.profileRows
            .filter((row) => row.label !== 'Phong cách cá nhân')
            .map((row) => {
              if (row.label === 'Lĩnh vực theo đuổi' && row.value === 'Chuyên ngành của bạn') {
                return { ...row, value: DEFAULT_PORTFOLIO_DATA.major };
              }
              if (row.label === 'Đơn vị học tập' && row.value === 'Trường Đại học của bạn') {
                return { ...row, value: DEFAULT_PORTFOLIO_DATA.school };
              }
              return row;
            })
        : DEFAULT_PORTFOLIO_DATA.profileRows,
      projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PORTFOLIO_DATA.projects,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

function loadInitialPalette(): PaletteId {
  try {
    const saved = localStorage.getItem(STORAGE_PALETTE_KEY);
    if (
      saved === 'cocoa-sage' ||
      saved === 'rose-espresso' ||
      saved === 'matcha-cream' ||
      saved === 'latte-clay'
    ) {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'cocoa-sage';
}

function loadInitialCosmic(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_COSMIC_KEY);
    if (saved === 'false') return false;
  } catch {
    // Ignore storage read errors
  }
  return true;
}

function loadInitialLayout(): ProjectLayoutMode {
  try {
    const saved = localStorage.getItem(STORAGE_LAYOUT_KEY);
    if (saved === 'journal' || saved === 'gallery') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'gallery';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('intro');
  const [transitionState, setTransitionState] = useState<'idle' | 'leaving' | 'entering'>('idle');
  const [transitionKey, setTransitionKey] = useState(0);
  const [palette, setPalette] = useState<PaletteId>(loadInitialPalette);
  const [cosmicEnabled, setCosmicEnabled] = useState<boolean>(loadInitialCosmic);
  const [layoutMode, setLayoutMode] = useState<ProjectLayoutMode>(loadInitialLayout);
  const [data, setData] = useState<PortfolioData>(loadInitialData);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('theme');
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    try {
      localStorage.setItem(STORAGE_PALETTE_KEY, palette);
    } catch {
      // Ignore storage write errors
    }
  }, [palette]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COSMIC_KEY, String(cosmicEnabled));
    } catch {
      // Ignore storage write errors
    }
  }, [cosmicEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LAYOUT_KEY, layoutMode);
    } catch {
      // Ignore storage write errors
    }
  }, [layoutMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors (e.g. very large avatar images)
    }
  }, [data]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const openCustomize = (tab: DrawerTab = 'theme') => {
    setDrawerTab(tab);
    setCustomizeOpen(true);
  };

  const handleNavigate = (view: PageView, sectionId?: string) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (view === activeView) {
      if (sectionId && sectionId !== 'top') {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      }
      return;
    }

    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }

    if (prefersReduced) {
      setActiveView(view);
      setTransitionKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setTransitionState('leaving');
    transitionTimerRef.current = window.setTimeout(() => {
      setActiveView(view);
      setTransitionKey((k) => k + 1);
      setTransitionState('entering');

      if (sectionId && sectionId !== 'top') {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      transitionTimerRef.current = window.setTimeout(() => {
        setTransitionState('idle');
      }, 480);
    }, 185);
  };

  const handleReset = () => {
    setData(DEFAULT_PORTFOLIO_DATA);
    setPalette('cocoa-sage');
    setCosmicEnabled(true);
    setLayoutMode('gallery');
    try {
      localStorage.removeItem(STORAGE_DATA_KEY);
      localStorage.removeItem(STORAGE_PALETTE_KEY);
      localStorage.removeItem(STORAGE_COSMIC_KEY);
      localStorage.removeItem(STORAGE_LAYOUT_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--ink-primary)]">
      <CosmicCursorCanvas enabled={cosmicEnabled} palette={palette} />

      <Navbar
        brandTitle={data.brandTitle}
        activeView={activeView}
        transitionKey={transitionKey}
        onNavigate={handleNavigate}
        onOpenCustomize={() => openCustomize('profile')}
      />

      <main
        key={transitionKey}
        data-state={transitionState}
        className="page-transition-stage flex-1"
      >
        {activeView === 'intro' && (
          <IntroView
            data={data}
            palette={palette}
            cosmicEnabled={cosmicEnabled}
            onToggleCosmic={() => setCosmicEnabled((prev) => !prev)}
            onPaletteChange={setPalette}
            onNavigate={handleNavigate}
            onOpenCustomize={() => openCustomize('profile')}
          />
        )}

        {activeView === 'projects' && (
          <ProjectsView
            data={data}
            layoutMode={layoutMode}
            onLayoutModeChange={setLayoutMode}
            onNavigate={handleNavigate}
            onOpenProjectEditor={() => openCustomize('projects')}
          />
        )}

        {activeView === 'conclusion' && (
          <ConclusionView
            data={data}
            onUpdateNote={(personalJournalNote) =>
              setData((prev) => ({ ...prev, personalJournalNote }))
            }
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer data={data} onNavigate={handleNavigate} />

      <CustomizeDrawer
        open={customizeOpen}
        initialTab={drawerTab}
        data={data}
        palette={palette}
        cosmicEnabled={cosmicEnabled}
        onToggleCosmic={() => setCosmicEnabled((prev) => !prev)}
        onClose={() => setCustomizeOpen(false)}
        onUpdateData={setData}
        onPaletteChange={setPalette}
        onReset={handleReset}
      />
    </div>
  );
}
