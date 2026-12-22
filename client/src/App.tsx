import { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Feather,
  Home,
  Languages,
  Map,
  Moon,
  Scroll,
  ScrollText,
  Sun,
} from 'lucide-react';
import { DevanagariLabView } from './components/DevanagariLabView';
import { HomePortalView, type AppView } from './components/HomePortalView';
import { LessonWorkbenchView } from './components/LessonWorkbenchView';
import { MasterLexiconView } from './components/MasterLexiconView';
import { RoadmapAndChartsView } from './components/RoadmapAndChartsView';
import { TibetanScriptStudioView } from './components/TibetanScriptStudioView';
import { TibetanWorkbenchView, type TibetanSubMode } from './components/TibetanWorkbenchView';
import { fetchLocalState, saveLocalState } from './utils/stateApi';

type ThemeId = 'obsidian' | 'ivory' | 'sepia';
type ScriptMode = 'both' | 'devanagari' | 'iast';

const THEME_STORAGE_KEY = 'prakriya_theme_v1';

function readInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'obsidian' || saved === 'ivory' || saved === 'sepia') return saved;
  } catch {
    // ignore
  }
  return 'obsidian';
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [theme, setTheme] = useState<ThemeId>(readInitialTheme);
  const [scriptMode, setScriptMode] = useState<ScriptMode>('both');
  const [lessonUnitId, setLessonUnitId] = useState<string>('sa-u03');
  const [lexiconUnitFilter, setLexiconUnitFilter] = useState<string>('all');
  const [tibetanTrack, setTibetanTrack] = useState<TibetanSubMode>('tibetan_classical');
  const [tibetanUnitId, setTibetanUnitId] = useState<string>('bo-cl-u01');
  const [localServerSynced, setLocalServerSynced] = useState(false);

  useEffect(() => {
    void fetchLocalState().then((st) => {
      if (!st) return;
      setLocalServerSynced(true);
      if (st.theme === 'obsidian' || st.theme === 'ivory' || st.theme === 'sepia') {
        setTheme(st.theme);
      }
      if (st.scriptMode === 'both' || st.scriptMode === 'devanagari' || st.scriptMode === 'iast') {
        setScriptMode(st.scriptMode);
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

  const navigate = (nextView: AppView, unitId?: string, nextTibetanTrack?: TibetanSubMode) => {
    if (nextView === 'lessons' && unitId) setLessonUnitId(unitId);
    if (nextView === 'lexicon') setLexiconUnitFilter(unitId || 'all');
    if (nextView === 'tibetan_workbench') {
      if (nextTibetanTrack) setTibetanTrack(nextTibetanTrack);
      if (unitId) setTibetanUnitId(unitId);
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ key: AppView; label: string; icon: typeof Home }> = [
    { key: 'home', label: '首頁', icon: Home },
    { key: 'lessons', label: '梵語課程', icon: BookOpen },
    { key: 'devanagari', label: '天城體實驗室', icon: Languages },
    { key: 'lexicon', label: '詞彙與 SRS', icon: BookMarked },
    { key: 'tibetan_studio', label: '烏梅／丘伊工坊', icon: Feather },
    { key: 'tibetan_workbench', label: '藏語課程', icon: ScrollText },
    { key: 'roadmap', label: '課綱與掛圖', icon: Map },
  ];

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Vyutpatti Layered Obsidian Atmospheric Stage */}
      <div className="bg-stage" aria-hidden="true">
        <div className="bg-manuscript" />
        <div className="bg-aurora" />
      </div>

      {/* Persistent Apple HIG × Linear Chrome Top Bar */}
      <header
        className="chrome-surface sticky top-0 z-30 border-b"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-5 h-14 flex items-center justify-between gap-3">
          {/* Left: Brand */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 cursor-pointer bg-transparent border-0 p-0 text-left shrink-0"
          >
            <img
              src="./prakriya-icon.jpeg"
              alt="Prakriyā"
              className="w-7 h-7 rounded-lg object-cover"
              style={{ border: '1px solid var(--border-accent)' }}
            />
            <div className="leading-tight">
              <div className="text-[14px] font-semibold tracking-tight flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                <span>Prakriyā</span>
                <span className="devanagari-text text-[13px] font-normal" style={{ color: 'var(--accent)' }}>
                  प्रक्रिया
                </span>
              </div>
            </div>
          </button>

          {/* Center: Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => navigate(item.key)}
                  data-active={active}
                  className="ghost-btn px-2.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: active ? 'var(--accent)' : undefined }} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Global Script Toggle + Theme Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="apple-segmented hidden sm:inline-flex items-center text-[11px]" title="全域梵語文字顯示模式">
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

            <div className="apple-segmented inline-flex items-center text-[11px]" title="切換介面主題（承襲 Vyutpatti 三主題）">
              <button
                type="button"
                onClick={() => setTheme('obsidian')}
                data-active={theme === 'obsidian'}
                className="apple-segmented-item p-1 cursor-pointer"
                title="Obsidian 黑曜石深色"
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTheme('ivory')}
                data-active={theme === 'ivory'}
                className="apple-segmented-item p-1 cursor-pointer"
                title="Ivory 象牙紙日間"
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTheme('sepia')}
                data-active={theme === 'sepia'}
                className="apple-segmented-item p-1 cursor-pointer"
                title="Sepia 羊皮紙暖色"
              >
                <Scroll className="w-3.5 h-3.5" />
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
                onClick={() => navigate(item.key)}
                data-active={active}
                className="ghost-btn px-2.5 py-1 text-[12px] whitespace-nowrap cursor-pointer"
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Stage */}
      <div className="relative z-10 flex-1">
        {view === 'home' && <HomePortalView onNavigate={navigate} />}
        {view === 'lessons' && (
          <LessonWorkbenchView
            scriptMode={scriptMode}
            initialUnitId={lessonUnitId}
            onOpenDevanagariLab={() => navigate('devanagari')}
            onOpenMasterLexicon={(uid) => navigate('lexicon', uid)}
          />
        )}
        {view === 'devanagari' && <DevanagariLabView />}
        {view === 'lexicon' && (
          <MasterLexiconView scriptMode={scriptMode} initialUnitFilter={lexiconUnitFilter} />
        )}
        {view === 'tibetan_studio' && <TibetanScriptStudioView />}
        {view === 'tibetan_workbench' && (
          <TibetanWorkbenchView
            key={`${tibetanTrack}-${tibetanUnitId}`}
            initialTrack={tibetanTrack}
            initialUnitId={tibetanUnitId}
            onOpenScriptStudio={() => navigate('tibetan_studio')}
          />
        )}
        {view === 'roadmap' && (
          <RoadmapAndChartsView
            onJumpSanskritUnit={(uid) => navigate('lessons', uid)}
            onJumpTibetanStudio={() => navigate('tibetan_studio')}
            onJumpTibetanUnit={(track, uid) => navigate('tibetan_workbench', uid, track)}
          />
        )}
      </div>
    </div>
  );
}
