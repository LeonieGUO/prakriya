import { useCallback, useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Database,
  Feather,
  Home,
  ListOrdered,
  Moon,
  Scroll,
  ScrollText,
  Sun,
  Table2,
  Volume2,
} from 'lucide-react';
import { DevanagariLabView } from './components/DevanagariLabView';
import { HomePortalView, type AppView, type LessonTabKey } from './components/HomePortalView';
import { LessonWorkbenchView } from './components/LessonWorkbenchView';
import { MasterLexiconView } from './components/MasterLexiconView';
import { RoadmapAndChartsView, type ReferenceTabKey } from './components/RoadmapAndChartsView';
import { SanskritSyllabusView, TibetanSyllabusView } from './components/SyllabusView';
import { TibetanScriptStudioView } from './components/TibetanScriptStudioView';
import { TibetanWorkbenchView, type TibetanSubMode } from './components/TibetanWorkbenchView';
import { fetchLocalState, saveLocalState } from './utils/stateApi';

type ThemeId = 'obsidian' | 'sepia' | 'ivory';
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

  const goHome = () => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSanskritSyllabus = () => {
    setView('sa_syllabus');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  const openTibetanSyllabus = () => {
    setView('bo_syllabus');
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

  const activeSpace: 'home' | 'sanskrit' | 'tibetan' =
    view === 'home'
      ? 'home'
      : view === 'bo_syllabus' || view === 'tibetan'
        ? 'tibetan'
        : 'sanskrit';

  const navItems: Array<{ id: string; label: string; icon: typeof Home; active: boolean; onClick: () => void }> =
    activeSpace === 'home'
      ? [
          { id: 'home', label: '首頁', icon: Home, active: true, onClick: goHome },
          { id: 'sa', label: '梵語課程（16 課）', icon: BookOpen, active: false, onClick: openSanskritSyllabus },
          { id: 'bo', label: '藏語課程（書體＋19 課）', icon: Feather, active: false, onClick: openTibetanSyllabus },
        ]
      : activeSpace === 'sanskrit'
        ? [
            { id: 'home', label: '首頁', icon: Home, active: false, onClick: goHome },
            { id: 'sa_syllabus', label: '梵語目錄', icon: ListOrdered, active: view === 'sa_syllabus', onClick: openSanskritSyllabus },
            { id: 'devanagari', label: '字母與發音', icon: Volume2, active: view === 'devanagari', onClick: () => openDevanagari('matrix') },
            { id: 'lessons', label: '梵語課堂', icon: BookOpen, active: view === 'lessons', onClick: () => openSanskritLesson(lessonUnitId, 'overview') },
            { id: 'lexicon', label: '詞彙與閃卡', icon: BookMarked, active: view === 'lexicon', onClick: () => openLexicon(lexiconUnitFilter) },
            { id: 'tables', label: '語法總表', icon: Table2, active: view === 'tables', onClick: () => openTables('paradigms') },
          ]
        : [
            { id: 'home', label: '首頁', icon: Home, active: false, onClick: goHome },
            { id: 'bo_syllabus', label: '藏語目錄', icon: ListOrdered, active: view === 'bo_syllabus', onClick: openTibetanSyllabus },
            {
              id: 'bo_studio',
              label: '字母與書體',
              icon: Feather,
              active: view === 'tibetan' && tibetanSection === 'studio',
              onClick: () => openTibetan('studio'),
            },
            {
              id: 'bo_lessons',
              label: '藏語課堂',
              icon: ScrollText,
              active: view === 'tibetan' && tibetanSection === 'lessons',
              onClick: () => openTibetan('lessons', tibetanTrack === 'verbinator' ? 'tibetan_classical' : tibetanTrack, tibetanUnitId),
            },
            {
              id: 'bo_verbinator',
              label: '動詞詞典',
              icon: Database,
              active: view === 'tibetan' && tibetanSection === 'verbinator',
              onClick: () => openTibetan('verbinator', 'verbinator'),
            },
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
            onClick={goHome}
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

          {/* Center: Clean Context-Separated Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="主導覽列">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  data-active={item.active}
                  className="ghost-btn px-3 py-1.5 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Icon
                    className="w-3.5 h-3.5"
                    style={{
                      color: item.active
                        ? activeSpace === 'tibetan'
                          ? 'var(--tibetan)'
                          : 'var(--accent)'
                        : undefined,
                    }}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Quick Cross-Language Switch + Script Toggle + Theme Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            {activeSpace === 'sanskrit' && (
              <button
                type="button"
                onClick={openTibetanSyllabus}
                className="ghost-btn hidden xl:inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium cursor-pointer"
                style={{ border: '1px solid var(--border-hairline)', color: 'var(--tibetan)' }}
                title="前往藏語系統課程"
              >
                <Feather className="w-3 h-3" />
                <span>藏語專區</span>
              </button>
            )}
            {activeSpace === 'tibetan' && (
              <button
                type="button"
                onClick={openSanskritSyllabus}
                className="ghost-btn hidden xl:inline-flex items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium cursor-pointer"
                style={{ border: '1px solid var(--border-hairline)', color: 'var(--accent)' }}
                title="前往梵語系統課程"
              >
                <BookOpen className="w-3 h-3" />
                <span>梵語專區</span>
              </button>
            )}

            {activeSpace !== 'tibetan' && (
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
            )}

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
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              data-active={item.active}
              className="ghost-btn px-2.5 py-1 text-[12.5px] font-medium whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1">
        {view === 'home' && (
          <HomePortalView
            completedUnits={completedUnits}
            onOpenSanskritSyllabus={openSanskritSyllabus}
            onOpenSanskritLesson={openSanskritLesson}
            onOpenDevanagari={openDevanagari}
            onOpenLexicon={openLexicon}
            onOpenTables={openTables}
            onOpenTibetanSyllabus={openTibetanSyllabus}
            onOpenTibetan={openTibetan}
          />
        )}

        {view === 'sa_syllabus' && (
          <SanskritSyllabusView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onBackHome={goHome}
            onOpenSanskritLesson={openSanskritLesson}
            onOpenDevanagari={openDevanagari}
            onOpenLexicon={openLexicon}
            onOpenTables={openTables}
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
            onBackToSyllabus={openSanskritSyllabus}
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

        {view === 'bo_syllabus' && (
          <TibetanSyllabusView
            completedUnits={completedUnits}
            onToggleComplete={toggleUnitCompleted}
            onBackHome={goHome}
            onOpenTibetan={openTibetan}
          />
        )}

        {view === 'tibetan' &&
          (tibetanSection === 'studio' ? (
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
          ))}
      </div>
    </div>
  );
}
