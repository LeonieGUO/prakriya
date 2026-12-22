import { useCallback, useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Feather,
  Home,
  Moon,
  Scroll,
  Sun,
  Table2,
  Volume2,
} from 'lucide-react';
import { DevanagariLabView } from './components/DevanagariLabView';
import { HomePortalView, type AppView, type LessonTabKey } from './components/HomePortalView';
import { LessonWorkbenchView } from './components/LessonWorkbenchView';
import { MasterLexiconView } from './components/MasterLexiconView';
import { RoadmapAndChartsView, type ReferenceTabKey } from './components/RoadmapAndChartsView';
import { TibetanScriptStudioView } from './components/TibetanScriptStudioView';
import { TibetanWorkbenchView, type TibetanSubMode } from './components/TibetanWorkbenchView';
import { fetchLocalState, saveLocalState } from './utils/stateApi';

type ThemeId = 'ivory' | 'sepia' | 'obsidian';
type ScriptMode = 'both' | 'devanagari' | 'iast';
type TibetanSection = 'studio' | 'lessons' | 'verbinator';

const THEME_STORAGE_KEY = 'prakriya_theme_v3';
const COMPLETED_STORAGE_KEY = 'prakriya_completed_units_v1';

function readInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'obsidian' || saved === 'sepia' || saved === 'ivory') return saved;
  } catch {
    // ignore
  }
  return 'obsidian';
}

function readInitialCompleted(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [theme, setTheme] = useState<ThemeId>(readInitialTheme);
  const [scriptMode, setScriptMode] = useState<ScriptMode>('both');
  const [completedUnits, setCompletedUnits] = useState<string[]>(readInitialCompleted);
  const [lessonUnitId, setLessonUnitId] = useState<string>('sa-u01');
  const [lessonTab, setLessonTab] = useState<LessonTabKey>('overview');
  const [devanagariSubTab, setDevanagariSubTab] = useState<'matrix' | 'cards' | 'quiz'>('matrix');
  const [lexiconUnitFilter, setLexiconUnitFilter] = useState<string>('all');
  const [tablesSubTab, setTablesSubTab] = useState<ReferenceTabKey>('paradigms');
  const [tibetanSection, setTibetanSection] = useState<TibetanSection>('lessons');
  const [tibetanTrack, setTibetanTrack] = useState<TibetanSubMode>('tibetan_classical');
  const [tibetanUnitId, setTibetanUnitId] = useState<string>('bo-cl-u01');
  const [localServerSynced, setLocalServerSynced] = useState(false);

  useEffect(() => {
    void fetchLocalState().then((st) => {
      if (!st) return;
      setLocalServerSynced(true);
      if (st.scriptMode === 'both' || st.scriptMode === 'devanagari' || st.scriptMode === 'iast') {
        setScriptMode(st.scriptMode);
      }
      if (Array.isArray(st.completedUnits) && st.completedUnits.length > 0) {
        setCompletedUnits((prev) => {
          const merged = Array.from(new Set([...prev, ...st.completedUnits!]));
          try {
            localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(merged));
          } catch {
            // ignore
          }
          return merged;
        });
      }
    });
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
    if (localServerSynced) {
      void saveLocalState({ theme, scriptMode });
    }
  }, [theme, scriptMode, localServerSynced]);

  const toggleUnitCompleted = useCallback(
    (unitId: string) => {
      setCompletedUnits((prev) => {
        const next = prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId];
        try {
          localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        if (localServerSynced) {
          void saveLocalState({ completedUnits: next });
        }
        return next;
      });
    },
    [localServerSynced],
  );

  const openSanskritLesson = (unitId: string, tab: LessonTabKey = 'overview') => {
    setLessonUnitId(unitId);
    setLessonTab(tab);
    setView('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDevanagari = (subTab: 'matrix' | 'cards' | 'quiz' = 'matrix') => {
    setDevanagariSubTab(subTab);
    setView('devanagari');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLexicon = (unitId = 'all') => {
    setLexiconUnitFilter(unitId);
    setView('lexicon');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTables = (subTab: ReferenceTabKey = 'paradigms') => {
    setTablesSubTab(subTab);
    setView('tables');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTibetan = (
    section: TibetanSection = 'lessons',
    track?: TibetanSubMode,
    unitId?: string,
  ) => {
    setTibetanSection(section);
    if (section === 'verbinator') {
      setTibetanTrack('verbinator');
    } else if (track) {
      setTibetanTrack(track);
    } else if (tibetanTrack === 'verbinator') {
      setTibetanTrack('tibetan_classical');
    }
    if (unitId) setTibetanUnitId(unitId);
    setView('tibetan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Student learning order: Syllabus → Sound & Script → Lessons → Vocab → Reference Tables → Tibetan
  const navItems: Array<{ key: AppView; label: string; icon: typeof Home; onClick: () => void }> = [
    { key: 'home', label: '課程目錄', icon: Home, onClick: () => { setView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
    { key: 'devanagari', label: '字母與發音', icon: Volume2, onClick: () => openDevanagari('matrix') },
    { key: 'lessons', label: '梵語課堂', icon: BookOpen, onClick: () => openSanskritLesson(lessonUnitId, 'overview') },
    { key: 'lexicon', label: '詞彙與閃卡', icon: BookMarked, onClick: () => openLexicon(lexiconUnitFilter) },
    { key: 'tables', label: '語法總表', icon: Table2, onClick: () => openTables('paradigms') },
    { key: 'tibetan', label: '藏語課程', icon: Feather, onClick: () => openTibetan(tibetanSection) },
  ];

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Layered Obsidian Manuscript Backdrop */}
      <div className="bg-stage" aria-hidden="true">
        <div className="bg-manuscript" />
        <div className="bg-aurora" />
      </div>

      {/* Clean Academic Top Navigation Bar */}
      <header
        className="chrome-surface sticky top-0 z-30 border-b"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 cursor-pointer bg-transparent border-0 p-0 text-left shrink-0"
          >
            <img
              src="./prakriya-icon.jpeg"
              alt="Prakriyā"
              className="w-7 h-7 rounded-lg object-cover"
              style={{ border: '1px solid var(--border-accent)' }}
            />
            <div className="leading-tight flex items-baseline gap-1.5">
              <span
                className="text-[16px] font-semibold tracking-tight"
                style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
              >
                Prakriyā
              </span>
              <span className="devanagari-text text-[14px]" style={{ color: 'var(--accent)' }}>
                प्रक्रिया
              </span>
            </div>
          </button>

          {/* Center: Student Learning-Order Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="主導覽列">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  data-active={active}
                  className="ghost-btn px-3 py-1.5 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: active ? 'var(--accent)' : undefined }} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Script Display Toggle + Theme Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="apple-segmented hidden sm:inline-flex items-center text-[11.5px]" title="切換梵語文字顯示方式">
              {(
                [
                  { key: 'both', label: '雙顯' },
                  { key: 'devanagari', label: '天城' },
                  { key: 'iast', label: 'IAST' },
                ] as const
              ).map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setScriptMode(m.key)}
                  data-active={scriptMode === m.key}
                  className="apple-segmented-item px-2 py-0.5 font-medium cursor-pointer"
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="apple-segmented inline-flex items-center text-[11px]" title="切換閱讀主題（黑曜石寫本／暖色羊皮紙／象牙紙本）">
              <button
                type="button"
                onClick={() => setTheme('obsidian')}
                data-active={theme === 'obsidian'}
                className="apple-segmented-item p-1.5 cursor-pointer"
                title="黑曜石寫本（預設）"
                aria-label="黑曜石寫本主題"
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTheme('sepia')}
                data-active={theme === 'sepia'}
                className="apple-segmented-item p-1.5 cursor-pointer"
                title="暖色羊皮紙"
                aria-label="羊皮紙主題"
              >
                <Scroll className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTheme('ivory')}
                data-active={theme === 'ivory'}
                className="apple-segmented-item p-1.5 cursor-pointer"
                title="象牙紙本"
                aria-label="象牙紙本主題"
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tablet / Mobile Compact Nav Row */}
        <div
          className="lg:hidden flex items-center gap-1 overflow-x-auto px-3 py-1.5 border-t"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {navItems.map((item) => {
            const active = view === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={item.onClick}
                data-active={active}
                className="ghost-btn px-2.5 py-1 text-[12.5px] font-medium whitespace-nowrap cursor-pointer"
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1">
        {view === 'home' && (
          <HomePortalView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onOpenSanskritLesson={openSanskritLesson}
            onOpenDevanagari={openDevanagari}
            onOpenLexicon={openLexicon}
            onOpenTables={openTables}
            onOpenTibetan={openTibetan}
          />
        )}

        {view === 'devanagari' && (
          <DevanagariLabView key={devanagariSubTab} initialSubTab={devanagariSubTab} />
        )}

        {view === 'lessons' && (
          <LessonWorkbenchView
            scriptMode={scriptMode}
            initialUnitId={lessonUnitId}
            initialTab={lessonTab}
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onSelectUnit={(uid) => setLessonUnitId(uid)}
            onBackToSyllabus={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenDevanagariLab={() => openDevanagari('matrix')}
            onOpenMasterLexicon={(uid) => openLexicon(uid)}
            onOpenReferenceTables={() => openTables('paradigms')}
          />
        )}

        {view === 'lexicon' && (
          <MasterLexiconView scriptMode={scriptMode} initialUnitFilter={lexiconUnitFilter} />
        )}

        {view === 'tables' && (
          <RoadmapAndChartsView
            key={tablesSubTab}
            scriptMode={scriptMode}
            initialTab={tablesSubTab}
            onJumpSanskritUnit={(uid) => openSanskritLesson(uid, 'overview')}
            onJumpTibetanStudio={() => openTibetan('studio')}
            onJumpTibetanUnit={(track, uid) => openTibetan('lessons', track, uid)}
          />
        )}

        {view === 'tibetan' && (
          <div>
            {/* Unified Tibetan Section Switcher */}
            <div
              className="chrome-surface border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-4 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => openTibetan('studio')}
                  data-active={tibetanSection === 'studio'}
                  className="underline-tab py-3 px-1 text-[13px] font-semibold whitespace-nowrap cursor-pointer bg-transparent border-x-0 border-t-0"
                >
                  1. 藏文字母與書體（烏梅／丘伊）
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openTibetan(
                      'lessons',
                      tibetanTrack === 'verbinator' ? 'tibetan_classical' : tibetanTrack,
                      tibetanUnitId,
                    )
                  }
                  data-active={tibetanSection === 'lessons'}
                  className="underline-tab py-3 px-1 text-[13px] font-semibold whitespace-nowrap cursor-pointer bg-transparent border-x-0 border-t-0"
                >
                  2. 藏語分級課程（古典・古藏・拉薩・對勘）
                </button>
                <button
                  type="button"
                  onClick={() => openTibetan('verbinator', 'verbinator')}
                  data-active={tibetanSection === 'verbinator'}
                  className="underline-tab py-3 px-1 text-[13px] font-semibold whitespace-nowrap cursor-pointer bg-transparent border-x-0 border-t-0"
                >
                  3. 藏語四時動詞庫（Verbinator 1,383）
                </button>
              </div>
            </div>

            {tibetanSection === 'studio' ? (
              <TibetanScriptStudioView />
            ) : (
              <TibetanWorkbenchView
                key={`${tibetanSection}-${tibetanTrack}-${tibetanUnitId}`}
                initialTrack={tibetanSection === 'verbinator' ? 'verbinator' : tibetanTrack}
                initialUnitId={tibetanUnitId}
                completedUnits={completedUnits}
                onToggleComplete={toggleUnitCompleted}
                onOpenScriptStudio={() => openTibetan('studio')}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
